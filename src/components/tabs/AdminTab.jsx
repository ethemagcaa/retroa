import React, { useState, useEffect } from "react";
import { Users, Mail, UserPlus, Trash2 } from "lucide-react";
import { Card, Badge, LoadingSpinner, ErrorMessage } from "../ui/index.jsx";
import { inviteTeamMember, fetchTeamMembers } from "../../api/client.js";
import toast from "react-hot-toast";

export default function AdminTab() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteTeam, setInviteTeam] = useState("");
  const [inviteRole, setInviteRole] = useState("");
  const [inviting, setInviting] = useState(false);

  const loadMembers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchTeamMembers();
      setMembers(data);
    } catch (err) {
      setError("Takım üyeleri yüklenirken hata oluştu.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembers();
  }, []);

  const handleInvite = async (e) => {
    e.preventDefault();
    if (!inviteName || !inviteEmail || !inviteTeam || !inviteRole) {
      toast.error("Lütfen tüm alanları doldurun.");
      return;
    }

    try {
      setInviting(true);
      await inviteTeamMember({
        full_name: inviteName,
        email: inviteEmail,
        team: inviteTeam,
        role: inviteRole
      });
      
      toast.success("Invitation sent successfully");
      toast("Invitation mail queued", { icon: "📧" });
      
      // Reset form
      setInviteName("");
      setInviteEmail("");
      setInviteTeam("");
      setInviteRole("");
      
      loadMembers();
    } catch (err) {
      toast.error("Davet gönderilirken bir hata oluştu.");
      console.error(err);
    } finally {
      setInviting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadMembers} />;
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Users className="h-7 w-7 text-cyan-400" />
          Admin Paneli
        </h1>
        <p className="text-slate-400 mt-1">
          Takım üyelerini yönetin ve yeni üyeler davet edin.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Invite Form */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-6 border-cyan-500/10 shadow-lg shadow-cyan-900/5">
            <div className="flex items-center gap-2 mb-6">
              <UserPlus className="h-5 w-5 text-cyan-400" />
              <h3 className="font-semibold text-white">Yeni Üye Davet Et</h3>
            </div>
            
            <form onSubmit={handleInvite} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Ad Soyad</label>
                <input
                  type="text"
                  placeholder="Can T."
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/50 py-2.5 px-4 text-sm text-slate-200 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                />
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">E-posta</label>
                <input
                  type="email"
                  placeholder="can@sirket.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/50 py-2.5 px-4 text-sm text-slate-200 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                />
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Takım</label>
                <input
                  type="text"
                  placeholder="Development"
                  value={inviteTeam}
                  onChange={(e) => setInviteTeam(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/50 py-2.5 px-4 text-sm text-slate-200 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                />
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Rol</label>
                <input
                  type="text"
                  placeholder="Senior Dev"
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/50 py-2.5 px-4 text-sm text-slate-200 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={inviting}
                className="w-full mt-2 flex items-center justify-center gap-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-4 py-2.5 text-sm font-semibold hover:bg-cyan-500/20 transition-all disabled:opacity-50"
              >
                {inviting ? <LoadingSpinner size="sm" /> : <Mail className="h-4 w-4" />}
                {inviting ? "Gönderiliyor..." : "Davetiye Gönder"}
              </button>
            </form>
          </Card>
        </div>

        {/* Team Members Table */}
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            <div className="p-4 border-b border-white/5 bg-slate-900/50 flex items-center justify-between">
              <h3 className="font-semibold text-white">Takım Üyeleri</h3>
              <Badge variant="neutral">{members.length} Kişi</Badge>
            </div>
            
            <div className="overflow-x-auto">
              {members.length === 0 ? (
                <div className="p-12 text-center text-slate-500 text-sm">
                  Henüz takım üyesi bulunmuyor.
                </div>
              ) : (
                <table className="w-full text-sm text-left text-slate-300">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-950/30 border-b border-white/5">
                    <tr>
                      <th className="px-6 py-4 font-medium">Kullanıcı</th>
                      <th className="px-6 py-4 font-medium">Takım</th>
                      <th className="px-6 py-4 font-medium">Durum</th>
                      <th className="px-6 py-4 font-medium text-right">İşlem</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 bg-slate-900/10">
                    {members.map((member) => (
                      <tr key={member.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">
                              {member.full_name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-medium text-slate-200">{member.full_name}</div>
                              <div className="text-xs text-slate-500">{member.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-slate-300">{member.team}</div>
                          <div className="text-xs text-slate-500">{member.role}</div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={member.status === 'active' ? 'success' : 'warning'}>
                            {member.status === 'active' ? 'Aktif' : 'Bekliyor'}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-slate-500 hover:text-rose-400 transition-colors">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
