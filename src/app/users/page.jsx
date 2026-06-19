"use client";

import { useState, useEffect } from "react";
import {
    Box,
    Typography,
    Button,
    Card,
    CardContent,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    CircularProgress,
    Avatar,
    Tooltip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonIcon from "@mui/icons-material/Person";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import EngineeringIcon from "@mui/icons-material/Engineering";
import GroupIcon from "@mui/icons-material/Group";
import { getUsersClient, createUserClient, deleteUserClient } from "@/actions/user.actions";

const roleConfig = {
    admin: {
        label: "Admin",
        color: "#764ba2",
        bg: "rgba(118,75,162,0.1)",
        icon: AdminPanelSettingsIcon,
    },
    developer: {
        label: "Geliştirici",
        color: "#667eea",
        bg: "rgba(102,126,234,0.1)",
        icon: EngineeringIcon,
    },
    member: {
        label: "Üye",
        color: "#28a745",
        bg: "rgba(40,167,69,0.1)",
        icon: PersonIcon,
    },
};

function getInitials(email) {
    return email ? email.slice(0, 2).toUpperCase() : "??";
}

function avatarColor(email) {
    const colors = ["#667eea", "#764ba2", "#f5576c", "#28a745", "#ff9500", "#00b4d8"];
    let hash = 0;
    for (let i = 0; i < email.length; i++) hash = email.charCodeAt(i) + hash * 31;
    return colors[Math.abs(hash) % colors.length];
}

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openDialog, setOpenDialog] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("member");
    const [deleteId, setDeleteId] = useState(null);
    const [name, setName] = useState("");

    useEffect(() => {
        fetchUsers();
    }, []);

    async function fetchUsers() {
        try {
            setLoading(true);
            const data = await getUsersClient();
            setUsers(data || []);
        } catch (err) {
            console.error("Kullanıcılar yüklenemedi:", err);
        } finally {
            setLoading(false);
        }
    }

    async function handleCreate(e) {
        e.preventDefault();
        if (!email.trim()) return;
        try {
            setSubmitting(true);
            const newUser = await createUserClient({ email: email.trim(), role, name: name.trim() });
            setUsers([newUser, ...users]);
            setEmail("");
            setRole("member");
            setName("");
            setOpenDialog(false);
        } catch (err) {
            alert("Hata: " + err.message);
        } finally {
            setSubmitting(false);
        }
    }

    async function handleDelete(id) {
        try {
            await deleteUserClient(id);
            setUsers(users.filter((u) => u.id !== id));
            setDeleteId(null);
        } catch (err) {
            alert("Silme hatası: " + err.message);
        }
    }

    const roleCounts = users.reduce((acc, u) => {
        acc[u.role] = (acc[u.role] || 0) + 1;
        return acc;
    }, {});

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
                <CircularProgress sx={{ color: "#667eea" }} />
            </Box>
        );
    }

    return (
        <Box>
            {/* Header */}
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                        Kullanıcılar
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        Ekip üyelerini yönetin ve rol atayın
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => setOpenDialog(true)}
                    sx={{
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        borderRadius: 2,
                        px: 3,
                        py: 1.2,
                        fontWeight: 600,
                        boxShadow: "0 4px 15px rgba(102,126,234,0.3)",
                        "&:hover": { boxShadow: "0 6px 20px rgba(102,126,234,0.4)" },
                    }}
                >
                    Kullanıcı Ekle
                </Button>
            </Box>

            {/* Stats Cards */}
            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 2, mb: 4 }}>
                {[
                    { label: "Toplam", count: users.length, color: "#667eea", Icon: GroupIcon },
                    { label: "Admin", count: roleCounts.admin || 0, color: "#764ba2", Icon: AdminPanelSettingsIcon },
                    { label: "Geliştirici", count: roleCounts.developer || 0, color: "#667eea", Icon: EngineeringIcon },
                    { label: "Üye", count: roleCounts.member || 0, color: "#28a745", Icon: PersonIcon },
                ].map(({ label, count, color, Icon }) => (
                    <Card key={label} sx={{ borderRadius: 3, border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                        <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
                            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <Box>
                                    <Typography variant="h4" sx={{ fontWeight: 700, color, lineHeight: 1 }}>
                                        {count}
                                    </Typography>
                                    <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: "block" }}>
                                        {label}
                                    </Typography>
                                </Box>
                                <Box sx={{ width: 44, height: 44, borderRadius: 2, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <Icon sx={{ color, fontSize: 22 }} />
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            {/* User Table */}
            {users.length === 0 ? (
                <Card sx={{ borderRadius: 3, border: "1px solid #f0f0f0" }}>
                    <CardContent sx={{ textAlign: "center", py: 8 }}>
                        <GroupIcon sx={{ fontSize: 64, color: "#ddd", mb: 2 }} />
                        <Typography variant="h6" color="textSecondary" sx={{ mb: 1 }}>
                            Henüz kullanıcı yok
                        </Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                            İlk ekip üyenizi ekleyerek başlayın
                        </Typography>
                        <Button
                            variant="outlined"
                            startIcon={<AddIcon />}
                            onClick={() => setOpenDialog(true)}
                            sx={{ borderColor: "#667eea", color: "#667eea" }}
                        >
                            Kullanıcı Ekle
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <TableContainer component={Card} sx={{ borderRadius: 3, border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ background: "linear-gradient(135deg, #667eea08, #764ba208)" }}>
                                <TableCell sx={{ fontWeight: 700, color: "#555", fontSize: "0.8rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Kullanıcı</TableCell>
                                <TableCell sx={{ fontWeight: 700, color: "#555", fontSize: "0.8rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Rol</TableCell>
                                <TableCell sx={{ fontWeight: 700, color: "#555", fontSize: "0.8rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>Kayıt Tarihi</TableCell>
                                <TableCell sx={{ fontWeight: 700, color: "#555", fontSize: "0.8rem", letterSpacing: "0.05em", textTransform: "uppercase" }} align="right">İşlemler</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users.map((user) => {
                                const cfg = roleConfig[user.role] || roleConfig.member;
                                const RoleIcon = cfg.icon;
                                return (
                                    <TableRow
                                        key={user.id}
                                        sx={{ "&:hover": { background: "#fafafa" }, "&:last-child td": { border: 0 } }}
                                    >
                                        <TableCell>
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                                <Avatar
                                                    sx={{
                                                        width: 38,
                                                        height: 38,
                                                        background: avatarColor(user.email),
                                                        fontSize: "0.85rem",
                                                        fontWeight: 700,
                                                    }}
                                                >
                                                    {getInitials(user.email)}
                                                </Avatar>
                                                <Box>
                                                    <Typography sx={{ fontWeight: 600, fontSize: "0.95rem" }}>
                                                        {user.email}
                                                    </Typography>
                                                    <Typography variant="caption" color="textSecondary" sx={{ fontFamily: "monospace" }}>
                                                        {user.id.substring(0, 12)}...
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                icon={<RoleIcon sx={{ fontSize: "16px !important", color: `${cfg.color} !important` }} />}
                                                label={cfg.label}
                                                size="small"
                                                sx={{
                                                    background: cfg.bg,
                                                    color: cfg.color,
                                                    fontWeight: 600,
                                                    border: `1px solid ${cfg.color}30`,
                                                    "& .MuiChip-icon": { ml: "6px" },
                                                }}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2" color="textSecondary">
                                                {user.created_at
                                                    ? new Date(user.created_at).toLocaleDateString("tr-TR", {
                                                        day: "2-digit",
                                                        month: "long",
                                                        year: "numeric",
                                                    })
                                                    : "-"}
                                            </Typography>
                                        </TableCell>
                                        <TableCell align="right">
                                            <Tooltip title="Kullanıcıyı sil">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => setDeleteId(user.id)}
                                                    sx={{
                                                        color: "#f5576c",
                                                        "&:hover": { background: "rgba(245,87,108,0.08)" },
                                                    }}
                                                >
                                                    <DeleteIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {/* Create Dialog */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
                <DialogTitle sx={{ pb: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>Yeni Kullanıcı</Typography>
                    <Typography variant="body2" color="textSecondary">Ekibe yeni bir üye ekleyin</Typography>
                </DialogTitle>
                <DialogContent sx={{ pt: 2 }}>
                    <TextField
                        fullWidth
                        label="E-posta"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        margin="dense"
                        variant="outlined"
                        placeholder="ornek@email.com"
                        autoFocus
                    />
                    <TextField
                        fullWidth
                        label="Ad Soyad"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        margin="dense"
                        variant="outlined"
                        placeholder="Adınızı Soyadınızı girin"
                    />
                    <FormControl fullWidth margin="dense">
                        <InputLabel>Rol</InputLabel>
                        <Select value={role} onChange={(e) => setRole(e.target.value)} label="Rol">
                            <MenuItem value="admin">
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <AdminPanelSettingsIcon sx={{ color: "#764ba2", fontSize: 20 }} />
                                    <Box>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>Admin</Typography>
                                        <Typography variant="caption" color="textSecondary">Tüm yetkilere sahip</Typography>
                                    </Box>
                                </Box>
                            </MenuItem>
                            <MenuItem value="developer">
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <EngineeringIcon sx={{ color: "#667eea", fontSize: 20 }} />
                                    <Box>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>Geliştirici</Typography>
                                        <Typography variant="caption" color="textSecondary">Proje ve görev erişimi</Typography>
                                    </Box>
                                </Box>
                            </MenuItem>
                            <MenuItem value="member">
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                    <PersonIcon sx={{ color: "#28a745", fontSize: 20 }} />
                                    <Box>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>Üye</Typography>
                                        <Typography variant="caption" color="textSecondary">Yalnızca görüntüleme</Typography>
                                    </Box>
                                </Box>
                            </MenuItem>
                        </Select>
                    </FormControl>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 3 }}>
                    <Button onClick={() => setOpenDialog(false)} sx={{ color: "#888" }}>İptal</Button>
                    <Button
                        onClick={handleCreate}
                        disabled={submitting || !email.trim()}
                        variant="contained"
                        sx={{
                            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            borderRadius: 2,
                            px: 3,
                            fontWeight: 600,
                        }}
                    >
                        {submitting ? <CircularProgress size={22} sx={{ color: "white" }} /> : "Ekle"}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Delete Confirm Dialog */}
            <Dialog open={!!deleteId} onClose={() => setDeleteId(null)} PaperProps={{ sx: { borderRadius: 3 } }}>
                <DialogTitle sx={{ fontWeight: 700 }}>Kullanıcıyı Sil?</DialogTitle>
                <DialogContent>
                    <Typography color="textSecondary">
                        Bu kullanıcı kalıcı olarak silinecek. Bu işlem geri alınamaz.
                    </Typography>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 3 }}>
                    <Button onClick={() => setDeleteId(null)}>İptal</Button>
                    <Button
                        onClick={() => handleDelete(deleteId)}
                        variant="contained"
                        color="error"
                        sx={{ borderRadius: 2, fontWeight: 600 }}
                    >
                        Sil
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}