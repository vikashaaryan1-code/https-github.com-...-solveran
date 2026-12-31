export type CountryCode = 'IN' | 'AE' | 'GB' | 'US';

export type AvailabilityStatus =
  | 'AVAILABLE'
  | 'RESERVED'
  | 'UNDER_OFFER'
  | 'UNDER_NEGOTIATION'
  | 'BOOKING_IN_PROGRESS'
  | 'SOLD'
  | 'RENTED'
  | 'WITHDRAWN'
  | 'EXPIRED'
  | 'TEMPORARILY_UNAVAILABLE';

export type ConstructionStatus =
  | 'PROPOSED'
  | 'PLANNING_APPROVAL'
  | 'APPROVED'
  | 'PRE_LAUNCH'
  | 'LAUNCHED'
  | 'EXCAVATION'
  | 'FOUNDATION'
  | 'STRUCTURE'
  | 'SUPERSTRUCTURE'
  | 'MEP_WORK'
  | 'INTERIOR_WORK'
  | 'FINISHING'
  | 'INSPECTION'
  | 'COMPLETION_PENDING'
  | 'READY_TO_MOVE'
  | 'HANDED_OVER'
  | 'DELAYED'
  | 'SUSPENDED'
  | 'CANCELLED';

export type VerificationStatus =
  | 'UNVERIFIED'
  | 'SUBMITTED'
  | 'VERIFICATION_PENDING'
  | 'IDENTITY_VERIFIED'
  | 'OWNERSHIP_VERIFIED'
  | 'LEGAL_REVIEW'
  | 'AUTHORITY_VERIFIED'
  | 'FULLY_VERIFIED'
  | 'REJECTED'
  | 'VERIFICATION_EXPIRED'
  | 'DISPUTED';

export type OwnershipStatus =
  | 'INDIVIDUAL_OWNER'
  | 'JOINT_OWNERSHIP'
  | 'COMPANY_OWNED'
  | 'DEVELOPER_OWNED'
  | 'AGENT_MANDATED'
  | 'LEASEHOLD'
  | 'FREEHOLD'
  | 'MORTGAGE_REGISTERED'
  | 'ENCUMBRANCE_CHECK_PENDING'
  | 'TRANSFER_PENDING'
  | 'TITLE_DISPUTED'
  | 'TRANSACTION_COMPLETED';

export interface PropertyListing {
  id: string;
  localPropertyId: string;
  countryCode: CountryCode;
  city: string;
  locality: string;
  title: string;
  transactionType: 'SALE' | 'RENT' | 'OFF_PLAN' | 'AUCTION';
  propertyType: 'APARTMENT' | 'VILLA' | 'PENTHOUSE' | 'COMMERCIAL' | 'LAND';
  availabilityStatus: AvailabilityStatus;
  constructionStatus: ConstructionStatus;
  verificationStatus: VerificationStatus;
  ownershipStatus: OwnershipStatus;
  authorityBadgeLabel: string;
  priceAmount: number;
  currency: 'INR' | 'AED' | 'GBP' | 'USD';
  areaValue: number;
  areaUnit: 'SQ_FT' | 'SQ_M';
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  aiEstimatedValue: number;
  aiValuationConfidence: number;
  estimatedMonthlyRent: number;
  completionPercentage: number;
  hasDigitalTwin: boolean;
  isOffPlan: boolean;
  lastStatusConfirmedAt: string;
  imageUrl: string;
}
