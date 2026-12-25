// Core API types based on the NestJS backend specification

export type BannedPlaceStatus = 'pending' | 'approved' | 'rejected';

export type BannedHistoryAction =
  | 'created'
  | 'updated'
  | 'approved'
  | 'rejected'
  | 'place_added'
  | 'place_removed'
  | 'dates_changed';

export interface Person {
  id: string;
  name: string | null;
  lastName: string | null;
  nickname: string | null;
  imagenProfileUrl: string[] | null;
  gender: "Male" | "Female" | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface PersonWithAccess extends Person {
  ownerPlaceId?: string;
  ownerPlaceName?: string;
  accessType?: 'owner' | 'shared';
  isShared?: boolean;
  sharedWithPlaces?: { id: string; name: string }[];
  banStatus?: 'active' | 'pending' | 'expired' | 'none';
}

export type PersonHistoryAction = 
  | 'created'
  | 'updated'
  | 'shared'
  | 'unshared'
  | 'access_removed'
  | 'ownership_transferred';

export interface PersonHistoryChange {
  field: string;
  oldValue: any;
  newValue: any;
}

export interface PersonHistory {
  id: string;
  personId: string;
  action: PersonHistoryAction;
  performedByUserId: string;
  performedByUserName?: string;
  performedAt: string;
  placeId: string | null;
  place?: Place | null;
  changes: PersonHistoryChange[] | null;
  notes: string | null;
}

export interface Place {
  id: string;
  name: string | null;
  city: string;
  placeEmail: string;
}

export interface BannedPlace {
  bannedId: string;
  placeId: string;
  status: BannedPlaceStatus;
  approvedByUserId?: string | null;
  rejectedByUserId?: string | null;
  approvedAt?: string | null;
  rejectedAt?: string | null;
  place?: Place;
}

export interface Banned {
  id: string;
  incidentNumber: number;
  startingDate: string;
  endingDate: string | null;
  howlong: {
    years: string;
    months: string;
    days: string;
  } | null;
  motive: string[];
  peopleInvolved: string | null;
  incidentReport: string | null;
  actionTaken: string | null;
  policeNotified: boolean;
  policeNotifiedDate: string | null;
  policeNotifiedTime: string | null;
  policeNotifiedEvent: string | null;
  isActive: boolean;
  createdByUserId: string;
  createdBy?: { id: string; placeId?: string | null };
  lastModifiedByUserId?: string | null;
  requiresApproval: boolean;
  violationsCount?: number;
  violationDates?: string[];
  noticeFileId?: string | null;
  noticeGeneratedAt?: string | null;
  person?: Person;
  bannedPlaces?: BannedPlace[];
}

// DTO types for API requests
export interface CreatePersonDto {
  name?: string;
  lastName?: string;
  nickname?: string;
  imagenProfileUrl?: string[];
  gender: "Male" | "Female";
}

export interface UpdatePersonDto {
  name?: string;
  lastName?: string;
  nickname?: string;
  imagenProfileUrl?: string[];
  gender?: "Male" | "Female";
}

export interface CreatePlaceDto {
  name: string;
  city: string;
  placeEmail: string;
}

export interface UpdatePlaceDto {
  name?: string;
  city?: string;
  placeEmail?: string;
}

export interface CreateBannedDto {
  personId: string;
  incidentNumber: number;
  startingDate: string;
  endingDate: string;
  motive: string[];
  peopleInvolved?: string;
  incidentReport?: string;
  actionTaken?: string;
  policeNotified: boolean;
  policeNotifiedDate?: string;
  policeNotifiedTime?: string;
  policeNotifiedEvent?: string;
  placeIds: string[];
}

export interface UpdateBannedDto {
  incidentNumber?: number;
  startingDate?: string;
  endingDate?: string | null;
  motive?: string[];
  peopleInvolved?: string;
  incidentReport?: string;
  actionTaken?: string;
  policeNotified?: boolean;
  policeNotifiedDate?: string | null;
  policeNotifiedTime?: string | null;
  policeNotifiedEvent?: string | null;
}

export interface PersonBanStatus {
  personId: string;
  isBanned: boolean;
  activeCount: number;
}

export interface ActiveBanInfo {
  placeId: string;
  placeName: string;
  bannedId: string;
  startingDate: string;
  endingDate: string | null;
  status: BannedPlaceStatus;
}

export interface CheckActiveBansResponse {
  personId: string;
  activeBans: ActiveBanInfo[];
}

export interface ApproveBannedPlaceDto {
  placeId: string;
  approved: boolean;
}

export interface BannedHistory {
  id: string;
  bannedId: string;
  action: BannedHistoryAction;
  performedByUserId: string;
  performedAt: string;
  details?: any;
  placeId?: string | null;
  performedBy?: {
    id: string;
    userName: string;
    role: string;
  };
  place?: Place;
}

export interface CurrentUser {
  userId: string;
  userName: string;
  role: string;
}

// Place Settings types
export interface PlaceSettings {
  placeId: string;
  acceptExternalBans: boolean;
  acceptBansFromPlaceIds: string[];
  sharePersons: boolean;
  sharePersonsWithPlaceIds: string[];
  acceptPersonsFromPlaceIds: string[];
  updatedAt: string;
}

export interface UpdatePlaceSettingsDto {
  acceptExternalBans?: boolean;
  acceptBansFromPlaceIds?: string[];
  sharePersons?: boolean;
  sharePersonsWithPlaceIds?: string[];
  acceptPersonsFromPlaceIds?: string[];
}

// Incoming person-share offer (another venue offered to share its persons
// with us); `accepted` reflects whether we have opted in.
export interface IncomingShareOffer {
  sourcePlaceId: string;
  sourcePlaceName: string | null;
  accepted: boolean;
}

export type ImportBansFilter = 'active_only' | 'all';

export interface ImportBansDto {
  sourcePlaceId: string;
  targetPlaceId: string;
  filter?: ImportBansFilter;
  allowCrossOrg?: boolean;
}

export interface ImportBansResult {
  imported: number;
  skipped: number;
  personsGranted: number;
}

