/**
 * @file api.js
 * Seam for Supabase Auth, Postgres Database, and Realtime subscriptions.
 * Currently uses localStorage initialized with mock JSON fixtures.
 * Teammates can replace local helpers with supabase.from(...) / supabase.rpc(...).
 */

import initialUsers from '../data/mockUsers.json';
import initialListings from '../data/mockListings.json';
import initialClaims from '../data/mockClaims.json';
import initialReports from '../data/mockReports.json';

const STORAGE_KEYS = {
  USERS: 'leftover_users_v1',
  SESSION_USER: 'leftover_session_user_v1',
  LISTINGS: 'leftover_listings_v1',
  CLAIMS: 'leftover_claims_v1',
  REPORTS: 'leftover_reports_v1'
};

// Fixtures are anchored to this timestamp; shift them to the first visit so
// demo countdowns and pickup windows are always fresh.
const FIXTURE_EPOCH = Date.parse('2026-12-29T12:00:00Z');
const fixtureOffset = Date.now() - FIXTURE_EPOCH;

function shiftDate(value) {
  if (!value) return value;
  const time = Date.parse(value);
  return Number.isNaN(time) ? value : new Date(time + fixtureOffset).toISOString();
}

function initStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(initialUsers));
  }
  if (!localStorage.getItem(STORAGE_KEYS.SESSION_USER)) {
    // Default logged in as donor-1
    localStorage.setItem(STORAGE_KEYS.SESSION_USER, JSON.stringify(initialUsers[0]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.LISTINGS)) {
    const seeded = initialListings.map((l) => ({
      ...l,
      prepared_at: shiftDate(l.prepared_at),
      pickup_by: shiftDate(l.pickup_by),
      expires_at: shiftDate(l.expires_at)
    }));
    localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(seeded));
  }
  if (!localStorage.getItem(STORAGE_KEYS.CLAIMS)) {
    const seeded = initialClaims.map((c) => ({
      ...c,
      claimed_at: shiftDate(c.claimed_at),
      collected_at: shiftDate(c.collected_at)
    }));
    localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(seeded));
  }
  if (!localStorage.getItem(STORAGE_KEYS.REPORTS)) {
    const seeded = initialReports.map((r) => ({
      ...r,
      created_at: shiftDate(r.created_at)
    }));
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(seeded));
  }
}

initStorage();

export const api = {
  // --- Auth & Session ---
  async getCurrentUser() {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION_USER);
    return raw ? JSON.parse(raw) : null;
  },

  async switchUser(userId) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    const target = users.find((u) => u.id === userId);
    if (target) {
      localStorage.setItem(STORAGE_KEYS.SESSION_USER, JSON.stringify(target));
      return target;
    }
    throw new Error('User not found');
  },

  async signIn(email, password) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) throw new Error('Invalid email or password');
    if (user.is_suspended) throw new Error('Account is suspended due to safety reports.');
    localStorage.setItem(STORAGE_KEYS.SESSION_USER, JSON.stringify(user));
    return user;
  },

  async signUp({ email, password, role, name, organization, phone }) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('Email already registered');
    }
    const newUser = {
      id: 'user-' + Math.random().toString(36).substr(2, 9),
      email,
      role,
      name,
      organization,
      phone,
      verification_status: role === 'ngo' ? 'pending' : 'approved',
      strike_count: 0,
      is_suspended: false
    };
    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(STORAGE_KEYS.SESSION_USER, JSON.stringify(newUser));
    return newUser;
  },

  async signOut() {
    localStorage.removeItem(STORAGE_KEYS.SESSION_USER);
    return true;
  },

  // --- Snapshot Data ---
  async getSnapshot() {
    return {
      users: JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)),
      listings: JSON.parse(localStorage.getItem(STORAGE_KEYS.LISTINGS)),
      claims: JSON.parse(localStorage.getItem(STORAGE_KEYS.CLAIMS)),
      reports: JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS))
    };
  },

  // --- Listings ---
  async createListing(listingData, analysisResult, effectiveExpiresAt) {
    const user = await this.getCurrentUser();
    if (!user || user.is_suspended) throw new Error('Unauthorized or suspended account');

    const listings = JSON.parse(localStorage.getItem(STORAGE_KEYS.LISTINGS));
    const newListing = {
      id: 'lst-' + Math.random().toString(36).substr(2, 9),
      donor_id: user.id,
      item: listingData.item,
      quantity: Number(listingData.quantity),
      unit: listingData.unit,
      diet: listingData.diet,
      prepared_at: listingData.prepared_at,
      storage: listingData.storage,
      pickup_by: listingData.pickup_by,
      expires_at: effectiveExpiresAt,
      address: listingData.address,
      lat: Number(listingData.lat) || 37.7749,
      lng: Number(listingData.lng) || -122.4194,
      status: 'live',
      analysis: analysisResult
    };
    listings.unshift(newListing);
    localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(listings));
    return newListing;
  },

  async updateListing(id, listingData, analysisResult, effectiveExpiresAt) {
    const listings = JSON.parse(localStorage.getItem(STORAGE_KEYS.LISTINGS));
    const index = listings.findIndex((l) => l.id === id);
    if (index === -1) throw new Error('Listing not found');
    
    listings[index] = {
      ...listings[index],
      ...listingData,
      quantity: Number(listingData.quantity),
      expires_at: effectiveExpiresAt,
      analysis: analysisResult
    };
    localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(listings));
    return listings[index];
  },

  async cancelListing(id, reason) {
    const listings = JSON.parse(localStorage.getItem(STORAGE_KEYS.LISTINGS));
    const listing = listings.find((l) => l.id === id);
    if (!listing) throw new Error('Listing not found');
    listing.status = 'cancelled';
    listing.cancel_reason = reason;
    localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(listings));
    return listing;
  },

  // --- Claims & OTP ---
  async claimListing(listingId, { pickup_name, pickup_phone }) {
    const user = await this.getCurrentUser();
    if (!user || user.role !== 'ngo') throw new Error('Only verified NGOs can claim');
    if (user.verification_status !== 'approved') throw new Error('NGO account pending admin approval');

    const listings = JSON.parse(localStorage.getItem(STORAGE_KEYS.LISTINGS));
    const listing = listings.find((l) => l.id === listingId);
    if (!listing || listing.status !== 'live') {
      throw new Error('Listing is no longer live or already claimed');
    }

    // Atomic claim lock simulation
    listing.status = 'claimed';
    localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(listings));

    const claims = JSON.parse(localStorage.getItem(STORAGE_KEYS.CLAIMS));
    const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();

    const newClaim = {
      id: 'claim-' + Math.random().toString(36).substr(2, 9),
      listing_id: listingId,
      ngo_id: user.id,
      pickup_name,
      pickup_phone,
      status: 'claimed',
      claimed_at: new Date().toISOString(),
      collected_at: null,
      otp: {
        code: randomOtp,
        failed_attempts: 0,
        locked_until: null
      }
    };
    claims.push(newClaim);
    localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));
    return newClaim;
  },

  async releaseClaim(claimId) {
    const claims = JSON.parse(localStorage.getItem(STORAGE_KEYS.CLAIMS));
    const claim = claims.find((c) => c.id === claimId);
    if (!claim) throw new Error('Claim not found');

    claim.status = 'released';
    localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));

    // Return listing to live state
    const listings = JSON.parse(localStorage.getItem(STORAGE_KEYS.LISTINGS));
    const listing = listings.find((l) => l.id === claim.listing_id);
    if (listing) {
      listing.status = 'live';
      localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(listings));
    }
    return true;
  },

  async verifyOtp(claimId, enteredOtp) {
    const claims = JSON.parse(localStorage.getItem(STORAGE_KEYS.CLAIMS));
    const claim = claims.find((c) => c.id === claimId);
    if (!claim) throw new Error('Claim not found');

    const otpObj = claim.otp;
    if (otpObj.locked_until && new Date().getTime() < new Date(otpObj.locked_until).getTime()) {
      const waitMins = Math.ceil((new Date(otpObj.locked_until).getTime() - Date.now()) / 60000);
      throw new Error(`OTP entry locked due to repeated failures. Try again in ${waitMins} minutes.`);
    }

    if (otpObj.code !== enteredOtp) {
      otpObj.failed_attempts += 1;
      if (otpObj.failed_attempts >= 5) {
        otpObj.locked_until = new Date(Date.now() + 15 * 60 * 1000).toISOString();
        localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));
        throw new Error('5 incorrect attempts. OTP entry locked for 15 minutes.');
      }
      localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));
      throw new Error(`Incorrect OTP. ${5 - otpObj.failed_attempts} attempts remaining.`);
    }

    // Correct OTP! Mark collected
    claim.status = 'collected';
    claim.collected_at = new Date().toISOString();
    localStorage.setItem(STORAGE_KEYS.CLAIMS, JSON.stringify(claims));

    const listings = JSON.parse(localStorage.getItem(STORAGE_KEYS.LISTINGS));
    const listing = listings.find((l) => l.id === claim.listing_id);
    if (listing) {
      listing.status = 'collected';
      localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(listings));
    }
    return true;
  },

  // --- Reports & 3-Strike Rule ---
  async submitReport({ claim_id, reason, photo_path }) {
    const user = await this.getCurrentUser();
    if (!user || user.role !== 'ngo') throw new Error('Only NGOs can submit reports');

    const claims = JSON.parse(localStorage.getItem(STORAGE_KEYS.CLAIMS));
    const claim = claims.find((c) => c.id === claim_id);
    if (!claim) throw new Error('Claim not found');

    const listings = JSON.parse(localStorage.getItem(STORAGE_KEYS.LISTINGS));
    const listing = listings.find((l) => l.id === claim.listing_id);
    const donorId = listing ? listing.donor_id : 'user-donor-1';

    const reports = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS));
    if (reports.some((r) => r.claim_id === claim_id)) {
      throw new Error('A report has already been submitted for this pickup.');
    }

    const newReport = {
      id: 'rep-' + Math.random().toString(36).substr(2, 9),
      claim_id,
      donor_id: donorId,
      ngo_id: user.id,
      reason,
      photo_path: photo_path || null,
      status: 'pending',
      created_at: new Date().toISOString()
    };
    reports.unshift(newReport);
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));

    // Increment strike count for donor & check 3-strike suspension
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    const donor = users.find((u) => u.id === donorId);
    if (donor) {
      donor.strike_count = (donor.strike_count || 0) + 1;
      if (donor.strike_count >= 3) {
        donor.is_suspended = true;
        // Cancel live listings & claims
        listings.forEach((l) => {
          if (l.donor_id === donor.id && l.status === 'live') {
            l.status = 'cancelled';
            l.cancel_reason = 'Account suspended due to 3 safety strikes.';
          }
        });
        localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(listings));
      }
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }

    return newReport;
  },

  // --- Admin Actions ---
  async approveNgo(userId) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    const user = users.find((u) => u.id === userId);
    if (user) {
      user.verification_status = 'approved';
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
    return true;
  },

  async dismissReport(reportId) {
    const reports = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS));
    const report = reports.find((r) => r.id === reportId);
    if (!report) throw new Error('Report not found');
    report.status = 'dismissed';
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));

    // Remove a strike from donor
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    const donor = users.find((u) => u.id === report.donor_id);
    if (donor && donor.strike_count > 0) {
      donor.strike_count -= 1;
      if (donor.strike_count < 3) {
        donor.is_suspended = false;
      }
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
    return true;
  },

  async restoreAccount(userId) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
    const user = users.find((u) => u.id === userId);
    if (user) {
      user.is_suspended = false;
      user.strike_count = 0;
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }
    return true;
  }
};
