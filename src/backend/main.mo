import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";

actor {
  // Access control
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  type Department = {
    #director;
    #actorProfession;
    #producer;
    #writer;
    #cinematographer;
    #editor;
    #musicDirector;
    #choreographer;
    #costumeDesigner;
    #makeupArtist;
    #soundEngineer;
    #stuntCoordinator;
    #artDirector;
    #lyricist;
    #playbackSinger;
  };

  module Department {
    public func toText(department : Department) : Text {
      switch (department) {
        case (#director) { "Director" };
        case (#actorProfession) { "Actor" };
        case (#producer) { "Producer" };
        case (#writer) { "Writer" };
        case (#cinematographer) { "Cinematographer" };
        case (#editor) { "Editor" };
        case (#musicDirector) { "Music Director" };
        case (#choreographer) { "Choreographer" };
        case (#costumeDesigner) { "Costume Designer" };
        case (#makeupArtist) { "Makeup Artist" };
        case (#soundEngineer) { "Sound Engineer" };
        case (#stuntCoordinator) { "Stunt Coordinator" };
        case (#artDirector) { "Art Director" };
        case (#lyricist) { "Lyricist" };
        case (#playbackSinger) { "Playback Singer" };
      };
    };
  };

  public type Profile = {
    name : Text;
    age : Nat;
    department : Department;
    experience : Nat;
    contactNumber : Text;
    languages : Text;
    movieTypeInterest : Text;
    previousMovies : Text;
    availability : Text;
    bio : Text;
    profilePhotoUrl : Text;
    showreelUrl : Text;
  };

  let profiles = Map.empty<Principal, Profile>();

  public shared ({ caller }) func createProfile(
    name : Text,
    age : Nat,
    department : Department,
    experience : Nat,
    contactNumber : Text,
    languages : Text,
    movieTypeInterest : Text,
    previousMovies : Text,
    availability : Text,
    bio : Text,
    profilePhotoUrl : Text,
    showreelUrl : Text,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only registered users can create profiles");
    };

    if (profiles.containsKey(caller)) {
      Runtime.trap("User already has a profile. Use updateProfile instead.");
    };

    let profile : Profile = {
      name;
      age;
      department;
      experience;
      contactNumber;
      languages;
      movieTypeInterest;
      previousMovies;
      availability;
      bio;
      profilePhotoUrl;
      showreelUrl;
    };

    profiles.add(caller, profile);
  };

  public shared ({ caller }) func updateProfile(
    name : Text,
    age : Nat,
    department : Department,
    experience : Nat,
    contactNumber : Text,
    languages : Text,
    movieTypeInterest : Text,
    previousMovies : Text,
    availability : Text,
    bio : Text,
    profilePhotoUrl : Text,
    showreelUrl : Text,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only registered users can update profiles");
    };

    if (not profiles.containsKey(caller)) {
      Runtime.trap("Profile does not exist. Use createProfile first.");
    };

    let profile : Profile = {
      name;
      age;
      department;
      experience;
      contactNumber;
      languages;
      movieTypeInterest;
      previousMovies;
      availability;
      bio;
      profilePhotoUrl;
      showreelUrl;
    };

    profiles.add(caller, profile);
  };

  public query ({ caller }) func getMyProfile() : async Profile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only registered users can access their profile");
    };

    switch (profiles.get(caller)) {
      case (null) { Runtime.trap("Profile not found") };
      case (?profile) { profile };
    };
  };

  public query ({ caller }) func getProfilesByDepartment(department : Department) : async [Profile] {
    let filtered = profiles.values().toArray().filter(
      func(profile) {
        profile.department == department;
      }
    );
    filtered;
  };

  public query ({ caller }) func getProfile(user : Principal) : async Profile {
    switch (profiles.get(user)) {
      case (null) { Runtime.trap("Profile not found") };
      case (?profile) { profile };
    };
  };

  public query ({ caller }) func getAllProfiles() : async [Profile] {
    profiles.values().toArray();
  };

  public shared ({ caller }) func deleteProfile() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only registered users can delete profiles");
    };

    switch (profiles.get(caller)) {
      case (null) { Runtime.trap("Profile not found") };
      case (?_) {
        profiles.remove(caller);
      };
    };
  };

  // Required by frontend: get caller's user profile
  public query ({ caller }) func getCallerUserProfile() : async ?Profile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only registered users can access their profile");
    };
    profiles.get(caller);
  };

  // Required by frontend: save caller's user profile
  public shared ({ caller }) func saveCallerUserProfile(profile : Profile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only registered users can save profiles");
    };
    profiles.add(caller, profile);
  };

  // Required by frontend: get another user's profile
  // Public access for networking - anyone can view profiles
  public query ({ caller }) func getUserProfile(user : Principal) : async ?Profile {
    profiles.get(user);
  };
};
