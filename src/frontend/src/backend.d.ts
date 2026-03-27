import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Profile {
    age: bigint;
    bio: string;
    movieTypeInterest: string;
    name: string;
    languages: string;
    showreelUrl: string;
    experience: bigint;
    availability: string;
    contactNumber: string;
    previousMovies: string;
    profilePhotoUrl: string;
    department: Department;
}
export enum Department {
    lyricist = "lyricist",
    editor = "editor",
    artDirector = "artDirector",
    musicDirector = "musicDirector",
    playbackSinger = "playbackSinger",
    director = "director",
    costumeDesigner = "costumeDesigner",
    writer = "writer",
    actorProfession = "actorProfession",
    stuntCoordinator = "stuntCoordinator",
    choreographer = "choreographer",
    makeupArtist = "makeupArtist",
    producer = "producer",
    cinematographer = "cinematographer",
    soundEngineer = "soundEngineer"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createProfile(name: string, age: bigint, department: Department, experience: bigint, contactNumber: string, languages: string, movieTypeInterest: string, previousMovies: string, availability: string, bio: string, profilePhotoUrl: string, showreelUrl: string): Promise<void>;
    deleteProfile(): Promise<void>;
    getAllProfiles(): Promise<Array<Profile>>;
    getCallerUserProfile(): Promise<Profile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyProfile(): Promise<Profile>;
    getProfile(user: Principal): Promise<Profile>;
    getProfilesByDepartment(department: Department): Promise<Array<Profile>>;
    getUserProfile(user: Principal): Promise<Profile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: Profile): Promise<void>;
    updateProfile(name: string, age: bigint, department: Department, experience: bigint, contactNumber: string, languages: string, movieTypeInterest: string, previousMovies: string, availability: string, bio: string, profilePhotoUrl: string, showreelUrl: string): Promise<void>;
}
