"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { deleteTaskClient, updateTaskClient } from "@/actions/task.actions";
import { getUsersClient } from "@/actions/user.actions";
import { getCommentsByTaskId, createComment, deleteComment } from "@/actions/comment.actions";
import {
  Box, Typography, Button, Card, CardContent,
  Select, MenuItem, FormControl,
  Dialog, DialogTitle, DialogContent, DialogActions,
  CircularProgress, Chip, TextField, Avatar, Divider,
  IconButton, Tooltip
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import AssignmentIcon from "@mui/icons-material/Assignment";
import FolderIcon from "@mui/icons-material/Folder";
import PersonIcon from "@mui/icons-material/Person";
import SendIcon from "@mui/icons-material/Send";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";

const statusConfig = {
  TODO: { label: "Yapılacak", color: "#ff9500", bg: "rgba(255,149,0,0.12)", chipBg: "#ff9500" },
  IN_PROGRESS: { label: "İşlemde", color: "#667eea", bg: "rgba(102,126,234,0.12)", chipBg: "#667eea" },
  DONE: { label: "Tamamlandı", color: "#28a745", bg: "rgba(40,167,69,0.12)", chipBg: "#28a745" },
};

function StatusSelector({ value, onChange }) {
  return (
    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
      {Object.entries(statusConfig).map(([key, cfg]) => (
        <Chip
          key={key}
          label={cfg.label}
          onClick={() => onChange(key)}
          sx={{
            cursor: "pointer",
            fontWeight: 600,
            background: value === key ? cfg.chipBg : "transparent",
            color: value === key ? "white" : cfg.color,
            border: `2px solid ${cfg.chipBg}`,
            transition: "all 0.15s",
            "&:hover": { background: cfg.chipBg, color: "white", opacity: 0.85 }
          }}
        />
      ))}
    </Box>
  );
}

export default function TaskDetailClient({ task }) {
  const router = useRouter();
  const [taskData, setTaskData] = useState(task);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editStatus, setEditStatus] = useState(task.status || "TODO");
  const [editAssignee, setEditAssignee] = useState(task.assigned_to || "");
  const [loading, setLoading] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const [users, setUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [newComment, setNewComment] = useState("");
  const [commentUser, setCommentUser] = useState("");
  const [commentSending, setCommentSending] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [usersData, commentsData] = await Promise.all([
          getUsersClient(),
          getCommentsByTaskId(task.id),
        ]);
        setUsers(usersData || []);
        setComments(commentsData || []);
      } catch (err) {
        console.error("Veri yüklenemedi:", err.message);
      } finally {
        setCommentsLoading(false);
      }
    }
    fetchData();
  }, [task.id]);

  function getUserName(id) {
    if (!id) return "Atanmadı";
    const user = users.find((u) => u.id === id);
    return user ? (user.name || user.email) : "Atanmadı";
  }

  function getInitials(id) {
    const name = getUserName(id);
    if (name === "Atanmadı") return "?";
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  }

  function formatDate(dateStr) {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleString("tr-TR", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    });
  }

  // Inline status change (outside edit mode)
  async function handleStatusChange(newStatus) {
    if (newStatus === taskData.status) return;
    try {
      setStatusLoading(true);
      const updated = await updateTaskClient({
        id: taskData.id,
        title: taskData.title,
        status: newStatus,
        assigned_to: taskData.assigned_to,
      });
      setTaskData(updated);
      setEditStatus(newStatus);
    } catch (err) {
      alert("Durum güncellenemedi: " + err.message);
    } finally {
      setStatusLoading(false);
    }
  }

  async function handleDelete() {
    try {
      setLoading(true);
      await deleteTaskClient(taskData.id);
      router.push("/tasks");
    } catch (err) {
      alert("Silme hatası: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate() {
    if (!editTitle.trim()) { alert("Görev başlığı gerekli"); return; }
    try {
      setLoading(true);
      const updated = await updateTaskClient({
        id: taskData.id,
        title: editTitle,
        status: editStatus,
        assigned_to: editAssignee || null,
      });
      setTaskData(updated);
      setEditing(false);
    } catch (err) {
      alert("Güncelleme hatası: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddComment() {
    if (!newComment.trim()) return;
    if (!commentUser) { alert("Lütfen yorum yapan kişiyi seçin"); return; }
    try {
      setCommentSending(true);
      const created = await createComment({
        task_id: taskData.id,
        user_id: commentUser,
        content: newComment.trim(),
      });
      setComments([...comments, created]);
      setNewComment("");
    } catch (err) {
      alert("Yorum eklenemedi: " + err.message);
    } finally {
      setCommentSending(false);
    }
  }

  async function handleDeleteComment(commentId) {
    if (!confirm("Yorum silinsin mi?")) return;
    try {
      await deleteComment(commentId);
      setComments(comments.filter((c) => c.id !== commentId));
    } catch (err) {
      alert("Yorum silinemedi: " + err.message);
    }
  }

  const cfg = statusConfig[taskData.status] || statusConfig.TODO;
  const assigneeName = getUserName(taskData.assigned_to);

  return (
    <Box sx={{ maxWidth: 800, mx: "auto" }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => router.back()}
        sx={{ mb: 3, color: "#667eea", fontWeight: 600, "&:hover": { background: "rgba(102,126,234,0.08)" } }}
      >
        Geri Dön
      </Button>

      {/* Hero Card */}
      <Card sx={{
        borderRadius: 4,
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        mb: 3,
        boxShadow: "0 8px 32px rgba(102,126,234,0.3)",
      }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 2 }}>
            <Box sx={{ flex: 1 }}>
              {editing ? (
                <TextField
                  fullWidth
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  variant="standard"
                  InputProps={{
                    sx: { color: "white", fontSize: "1.8rem", fontWeight: 700, "&:before": { borderColor: "rgba(255,255,255,0.4)" }, "&:after": { borderColor: "white" } }
                  }}
                />
              ) : (
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, lineHeight: 1.2 }}>
                  {taskData.title}
                </Typography>
              )}
              <Box sx={{ display: "flex", gap: 1.5, alignItems: "center", flexWrap: "wrap", mt: 2 }}>
                {editing ? (
                  <FormControl size="small" sx={{ minWidth: 160 }}>
                    <Select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      sx={{ color: "white", "& .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.5)" }, "& .MuiSvgIcon-root": { color: "white" } }}
                    >
                      <MenuItem value="TODO">Yapılacak</MenuItem>
                      <MenuItem value="IN_PROGRESS">İşlemde</MenuItem>
                      <MenuItem value="DONE">Tamamlandı</MenuItem>
                    </Select>
                  </FormControl>
                ) : (
                  <Chip label={cfg.label} sx={{ background: "rgba(255,255,255,0.2)", color: "white", fontWeight: 700, backdropFilter: "blur(10px)" }} />
                )}
                <Typography variant="caption" sx={{ opacity: 0.7, fontFamily: "monospace" }}>
                  #{taskData.id.substring(0, 8)}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", gap: 1 }}>
              {editing ? (
                <>
                  <Button onClick={handleUpdate} disabled={loading} startIcon={<SaveIcon />}
                    sx={{ color: "white", border: "1px solid rgba(255,255,255,0.4)", borderRadius: 2, "&:hover": { background: "rgba(255,255,255,0.1)" } }}>
                    {loading ? <CircularProgress size={18} sx={{ color: "white" }} /> : "Kaydet"}
                  </Button>
                  <Button onClick={() => setEditing(false)} startIcon={<CancelIcon />}
                    sx={{ color: "rgba(255,255,255,0.7)", borderRadius: 2 }}>
                    İptal
                  </Button>
                </>
              ) : (
                <>
                  <Button onClick={() => setEditing(true)} startIcon={<EditIcon />}
                    sx={{ color: "white", border: "1px solid rgba(255,255,255,0.4)", borderRadius: 2, "&:hover": { background: "rgba(255,255,255,0.1)" } }}>
                    Düzenle
                  </Button>
                  <Button onClick={() => setOpenDeleteDialog(true)} startIcon={<DeleteIcon />}
                    sx={{ color: "#ffb3b3", borderRadius: 2, "&:hover": { background: "rgba(255,100,100,0.15)" } }}>
                    Sil
                  </Button>
                </>
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Info Cards */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2, mb: 3 }}>
        {/* Proje ID */}
        <Card sx={{ borderRadius: 3, border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Box sx={{ width: 32, height: 32, borderRadius: 1.5, background: "rgba(102,126,234,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <FolderIcon sx={{ fontSize: 18, color: "#667eea" }} />
              </Box>
              <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Proje ID
              </Typography>
            </Box>
            <Typography sx={{ fontFamily: "monospace", fontSize: "0.85rem", color: "#333", wordBreak: "break-all" }}>
              {taskData.project_id}
            </Typography>
          </CardContent>
        </Card>

        {/* Atanan Kişi */}
        <Card sx={{ borderRadius: 3, border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Box sx={{ width: 32, height: 32, borderRadius: 1.5, background: "rgba(102,126,234,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <PersonIcon sx={{ fontSize: 18, color: "#667eea" }} />
              </Box>
              <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Atanan Kişi
              </Typography>
            </Box>
            {editing ? (
              <FormControl fullWidth size="small">
                <Select value={editAssignee} onChange={(e) => setEditAssignee(e.target.value)} displayEmpty>
                  <MenuItem value=""><em>Atanmadı</em></MenuItem>
                  {users.map((u) => (
                    <MenuItem key={u.id} value={u.id}>{u.name || u.email}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            ) : (
              <Typography sx={{ fontSize: "1rem", color: taskData.assigned_to ? "#333" : "#bbb", fontStyle: taskData.assigned_to ? "normal" : "italic" }}>
                {assigneeName}
              </Typography>
            )}
          </CardContent>
        </Card>
      </Box>

      {/* Status Card — inline değiştirme */}
      <Card sx={{ borderRadius: 3, border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <Box sx={{ width: 32, height: 32, borderRadius: 1.5, background: cfg.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <AssignmentIcon sx={{ fontSize: 18, color: cfg.color }} />
            </Box>
            <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Durum
            </Typography>
            {statusLoading && <CircularProgress size={16} sx={{ ml: 1 }} />}
          </Box>
          <StatusSelector value={taskData.status} onChange={handleStatusChange} />
        </CardContent>
      </Card>

      {/* Comments */}
      <Card sx={{ borderRadius: 3, border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
            <Box sx={{ width: 32, height: 32, borderRadius: 1.5, background: "rgba(102,126,234,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ChatBubbleOutlineIcon sx={{ fontSize: 18, color: "#667eea" }} />
            </Box>
            <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Yorumlar ({comments.length})
            </Typography>
          </Box>

          {/* Yorum listesi */}
          {commentsLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
              <CircularProgress size={28} />
            </Box>
          ) : comments.length === 0 ? (
            <Typography sx={{ color: "#bbb", fontStyle: "italic", textAlign: "center", py: 2 }}>
              Henüz yorum yok.
            </Typography>
          ) : (
            <Box sx={{ mb: 3 }}>
              {comments.map((c, i) => (
                <Box key={c.id}>
                  <Box sx={{ display: "flex", gap: 2, py: 2, alignItems: "flex-start" }}>
                    <Avatar sx={{ width: 36, height: 36, background: "linear-gradient(135deg, #667eea, #764ba2)", fontSize: "0.8rem", fontWeight: 700, flexShrink: 0 }}>
                      {getInitials(c.user_id)}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5, flexWrap: "wrap" }}>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: "#333" }}>
                          {getUserName(c.user_id)}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#aaa" }}>
                          {formatDate(c.created_at)}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: "#555", lineHeight: 1.6 }}>
                        {c.content}
                      </Typography>
                    </Box>
                    <Tooltip title="Yorumu sil">
                      <IconButton size="small" onClick={() => handleDeleteComment(c.id)} sx={{ color: "#ddd", "&:hover": { color: "#e74c3c" } }}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                  {i < comments.length - 1 && <Divider />}
                </Box>
              ))}
            </Box>
          )}

          {/* Yeni yorum */}
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <FormControl fullWidth size="small">
              <Select
                value={commentUser}
                onChange={(e) => setCommentUser(e.target.value)}
                displayEmpty
                renderValue={(val) => val ? getUserName(val) : <span style={{ color: "#aaa" }}>Yorum yapan kişi...</span>}
              >
                <MenuItem value="" disabled><em>Kişi seç</em></MenuItem>
                {users.map((u) => (
                  <MenuItem key={u.id} value={u.id}>{u.name || u.email}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <Box sx={{ display: "flex", gap: 1 }}>
              <TextField
                fullWidth
                multiline
                maxRows={4}
                placeholder="Yorum yaz..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleAddComment(); } }}
                size="small"
                variant="outlined"
              />
              <Button
                variant="contained"
                onClick={handleAddComment}
                disabled={commentSending || !newComment.trim() || !commentUser}
                sx={{ minWidth: 48, px: 2, background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", borderRadius: 2 }}
              >
                {commentSending ? <CircularProgress size={20} sx={{ color: "white" }} /> : <SendIcon fontSize="small" />}
              </Button>
            </Box>
            <Typography variant="caption" color="textSecondary">
              Enter ile gönder, Shift+Enter ile yeni satır
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Delete Dialog */}
      <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)} PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>Görevi Sil?</DialogTitle>
        <DialogContent>
          <Typography color="textSecondary">
            "<strong>{taskData.title}</strong>" görevi kalıcı olarak silinecek.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setOpenDeleteDialog(false)}>İptal</Button>
          <Button onClick={handleDelete} disabled={loading} variant="contained" color="error" sx={{ borderRadius: 2, fontWeight: 600 }}>
            {loading ? <CircularProgress size={22} /> : "Sil"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}