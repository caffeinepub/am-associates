import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Service, SiteSettings, TeamMember } from "../backend.d";
import { useActor } from "./useActor";

// ── Public queries ──────────────────────────────────────

export function useSiteSettings() {
  const { actor, isFetching } = useActor();
  return useQuery<SiteSettings>({
    queryKey: ["siteSettings"],
    queryFn: async () => {
      if (!actor) {
        return {
          ownerName: "A M Associates",
          ownerWhatsApp: "",
          tagline: "Strategic Consulting for Sustainable Growth",
          aboutText:
            "We deliver expert consulting solutions tailored to your business goals. Our team of seasoned professionals combines industry knowledge with innovative strategies.",
        };
      }
      return actor.getSiteSettings();
    },
    enabled: !isFetching,
    staleTime: 60_000,
  });
}

export function useAllServices() {
  const { actor, isFetching } = useActor();
  return useQuery<Service[]>({
    queryKey: ["services"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllServices();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAllTeamMembers() {
  const { actor, isFetching } = useActor();
  return useQuery<TeamMember[]>({
    queryKey: ["teamMembers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTeamMembers();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAllLeads() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["leads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

// ── Mutations ───────────────────────────────────────────

export function useSubmitLead() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      phone,
      location,
      message,
    }: {
      name: string;
      phone: string;
      location: string;
      message: string | null;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitLead(name, phone, location, message);
    },
  });
}

export function useInitializeSampleData() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.initializeSampleData();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
      queryClient.invalidateQueries({ queryKey: ["teamMembers"] });
      queryClient.invalidateQueries({ queryKey: ["siteSettings"] });
    },
  });
}

export function useAddOrUpdateTeamMember() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (member: Omit<TeamMember, "id"> & { id: bigint }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addOrUpdateTeamMember(
        member.id,
        member.name,
        member.role,
        member.bio,
        member.order,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["teamMembers"] });
    },
  });
}

export function useDeleteTeamMember() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteTeamMember(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["teamMembers"] });
    },
  });
}

export function useAddOrUpdateService() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (service: Omit<Service, "id"> & { id: bigint }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addOrUpdateService(
        service.id,
        service.title,
        service.description,
        service.order,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
  });
}

export function useDeleteService() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteService(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
  });
}

export function useUpdateSiteSettings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (settings: SiteSettings) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateSiteSettings(settings);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["siteSettings"] });
    },
  });
}
