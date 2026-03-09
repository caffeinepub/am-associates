import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TeamMember {
    id: bigint;
    bio: string;
    order: bigint;
    name: string;
    role: string;
}
export interface SiteSettings {
    ownerName: string;
    ownerWhatsApp: string;
    tagline: string;
    aboutText: string;
}
export interface Service {
    id: bigint;
    title: string;
    order: bigint;
    description: string;
}
export interface Lead {
    id: bigint;
    visitorName: string;
    message?: string;
    timestamp: bigint;
    phone: string;
    location: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addOrUpdateService(id: bigint, title: string, description: string, order: bigint): Promise<void>;
    addOrUpdateTeamMember(id: bigint, name: string, role: string, bio: string, order: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteService(id: bigint): Promise<void>;
    deleteTeamMember(id: bigint): Promise<void>;
    getAllLeads(): Promise<Array<Lead>>;
    getAllServices(): Promise<Array<Service>>;
    getAllTeamMembers(): Promise<Array<TeamMember>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getSiteSettings(): Promise<SiteSettings>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initializeSampleData(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitLead(name: string, phone: string, location: string, message: string | null): Promise<bigint>;
    updateSiteSettings(newSettings: SiteSettings): Promise<void>;
}
