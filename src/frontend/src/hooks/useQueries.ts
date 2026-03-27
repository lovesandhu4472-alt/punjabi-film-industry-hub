import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Profile } from "../backend";
import { Department } from "../backend";
import { useActor } from "./useActor";

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<Profile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useGetMyProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<Profile>({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getMyProfile();
    },
    enabled: !!actor && !isFetching,
    retry: false,
  });
}

export function useGetProfilesByDepartment(department: Department) {
  const { actor, isFetching } = useActor();
  return useQuery<Profile[]>({
    queryKey: ["profilesByDepartment", department],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProfilesByDepartment(department);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllProfiles() {
  const { actor, isFetching } = useActor();
  return useQuery<Profile[]>({
    queryKey: ["allProfiles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProfiles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      age: bigint;
      department: Department;
      experience: bigint;
      contactNumber: string;
      languages: string;
      movieTypeInterest: string;
      previousMovies: string;
      availability: string;
      bio: string;
      profilePhotoUrl: string;
      showreelUrl: string;
    }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.createProfile(
        data.name,
        data.age,
        data.department,
        data.experience,
        data.contactNumber,
        data.languages,
        data.movieTypeInterest,
        data.previousMovies,
        data.availability,
        data.bio,
        data.profilePhotoUrl,
        data.showreelUrl,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
      queryClient.invalidateQueries({ queryKey: ["allProfiles"] });
    },
  });
}

export function useUpdateProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      age: bigint;
      department: Department;
      experience: bigint;
      contactNumber: string;
      languages: string;
      movieTypeInterest: string;
      previousMovies: string;
      availability: string;
      bio: string;
      profilePhotoUrl: string;
      showreelUrl: string;
    }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.updateProfile(
        data.name,
        data.age,
        data.department,
        data.experience,
        data.contactNumber,
        data.languages,
        data.movieTypeInterest,
        data.previousMovies,
        data.availability,
        data.bio,
        data.profilePhotoUrl,
        data.showreelUrl,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
      queryClient.invalidateQueries({ queryKey: ["allProfiles"] });
    },
  });
}

export function useDeleteProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not authenticated");
      return actor.deleteProfile();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
      queryClient.invalidateQueries({ queryKey: ["allProfiles"] });
    },
  });
}

export { Department };
