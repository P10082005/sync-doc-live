import { request } from './api';

type TeamMember = {
  _id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

export async function fetchTeamMembers(): Promise<TeamMember[]> {
  return await request('/api/team');
}

export async function inviteTeamMember(payload: { name: string; email: string; role: string }) {
  return await request('/api/team', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateTeamMemberRole(id: string, role: string) {
  return await request(`/api/team/${id}/role`, { method: 'PUT', body: JSON.stringify({ role }) });
}

export async function removeTeamMember(id: string) {
  return await request(`/api/team/${id}`, { method: 'DELETE' });
}

export type { TeamMember };