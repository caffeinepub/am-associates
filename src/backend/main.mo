import Map "mo:core/Map";
import Set "mo:core/Set";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Array "mo:core/Array";
import Func "mo:core/Func";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type TeamMember = {
    id : Nat;
    name : Text;
    role : Text;
    bio : Text;
    order : Nat;
  };

  type Service = {
    id : Nat;
    title : Text;
    description : Text;
    order : Nat;
  };

  type Lead = {
    id : Nat;
    visitorName : Text;
    phone : Text;
    location : Text;
    timestamp : Int;
    message : ?Text;
  };

  type SiteSettings = {
    ownerWhatsApp : Text;
    ownerName : Text;
    tagline : Text;
    aboutText : Text;
  };

  public type UserProfile = {
    name : Text;
  };

  module TeamMember {
    public func compareByOrder(a : TeamMember, b : TeamMember) : Order.Order {
      Nat.compare(a.order, b.order);
    };
  };

  module Service {
    public func compareByOrder(a : Service, b : Service) : Order.Order {
      Nat.compare(a.order, b.order);
    };
  };

  var nextLeadId = 1;

  let teamMembers = Map.empty<Nat, TeamMember>();
  let services = Map.empty<Nat, Service>();
  let leads = Map.empty<Nat, Lead>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var siteSettings : SiteSettings = {
    ownerWhatsApp = "123456789";
    ownerName = "Ahmad";
    tagline = "Helping Businesses Grow";
    aboutText = "We provide consulting services for businesses.";
  };

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Public Queries
  public query ({ caller }) func getAllTeamMembers() : async [TeamMember] {
    teamMembers.values().toArray().sort(TeamMember.compareByOrder);
  };

  public query ({ caller }) func getAllServices() : async [Service] {
    services.values().toArray().sort(Service.compareByOrder);
  };

  public query ({ caller }) func getSiteSettings() : async SiteSettings {
    siteSettings;
  };

  public shared ({ caller }) func submitLead(name : Text, phone : Text, location : Text, message : ?Text) : async Nat {
    let lead : Lead = {
      id = nextLeadId;
      visitorName = name;
      phone;
      location;
      timestamp = Time.now();
      message;
    };
    leads.add(lead.id, lead);
    nextLeadId += 1;
    lead.id;
  };

  // Admin-only Queries
  public query ({ caller }) func getAllLeads() : async [Lead] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view leads");
    };
    leads.values().toArray();
  };

  // Admin-only Mutations
  public shared ({ caller }) func addOrUpdateTeamMember(id : Nat, name : Text, role : Text, bio : Text, order : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can modify team members");
    };
    let member : TeamMember = {
      id;
      name;
      role;
      bio;
      order;
    };
    teamMembers.add(id, member);
  };

  public shared ({ caller }) func deleteTeamMember(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete team members");
    };
    teamMembers.remove(id);
  };

  public shared ({ caller }) func addOrUpdateService(id : Nat, title : Text, description : Text, order : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can modify services");
    };
    let service : Service = {
      id;
      title;
      description;
      order;
    };
    services.add(id, service);
  };

  public shared ({ caller }) func deleteService(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete services");
    };
    services.remove(id);
  };

  public shared ({ caller }) func updateSiteSettings(newSettings : SiteSettings) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update site settings");
    };
    siteSettings := newSettings;
  };

  // Initialization
  public shared ({ caller }) func initializeSampleData() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can initialize data");
    };

    // Add sample team members
    teamMembers.add(1, { id = 1; name = "Ahmad"; role = "Owner"; bio = "Owner and Lead Consultant"; order = 1 });
    teamMembers.add(2, { id = 2; name = "Major Worker"; role = "Consultant"; bio = "Expert in Business Consulting"; order = 2 });
    teamMembers.add(3, { id = 3; name = "Work Doer"; role = "Assistant"; bio = "Focuses on Research and Analysis"; order = 3 });

    // Add sample services
    services.add(1, { id = 1; title = "Business Consulting"; description = "Comprehensive business consulting services"; order = 1 });
    services.add(2, { id = 2; title = "Strategy Planning"; description = "Expert strategy planning services"; order = 2 });
    services.add(3, { id = 3; title = "Operations Management"; description = "Efficient operations management consulting"; order = 3 });

    // Update site settings
    siteSettings := {
      ownerWhatsApp = "123456789";
      ownerName = "Ahmad";
      tagline = "Helping Businesses Grow";
      aboutText = "We provide consulting services for businesses.";
    };
  };
};
