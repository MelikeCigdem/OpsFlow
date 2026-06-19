"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { deleteProjectClient, updateProjectClient } from "@/actions/project.actions";
import { deleteTaskClient, createTaskClient } from "@/actions/task.actions";
import { getUsersClient } from "@/actions/user.actions";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CardActions,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Chip,
  Alert,
  CircularProgress,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  FormHelperText
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

export default function ProjectDetailClient({ project, tasks }) {
  const router = useRouter();
  const [projectData, setProjectData] = useState(project);
  const [taskList, setTaskList] = useState(tasks || []);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(project.name);
  const [editDesc, setEditDesc] = useState(project.description || "");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState("");
  const [openTaskDialog, setOpenTaskDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);

  useEffect(() => {
    async function fetchUsers() {
      setUsersLoading(true);
      try {
        const data = await getUsersClient();
        setUsers(data || []);
      } catch (err) {
        console.error("Kullanıcılar yüklenemedi:", err.message);
      } finally {
        setUsersLoading(false);
      }
    }
    fetchUsers();
  }, []);

  function handleOpenTaskDialog() {
    setNewTaskTitle("");
    setNewTaskAssignee("");
    setOpenTaskDialog(true);
  }

  async function handleDelete() {
    try {
      setLoading(true);
      await deleteProjectClient(projectData.id);
      router.push("/projects");
    } catch (err) {
      alert("Silme hatası: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate() {
    if (!editName.trim()) {
      alert("Proje adı gerekli");
      return;
    }
    try {
      setLoading(true);
      const updated = await updateProjectClient({
        id: projectData.id,
        name: editName,
        description: editDesc
      });
      setProjectData(updated);
      setEditing(false);
    } catch (err) {
      alert("Güncelleme hatası: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddTask() {
    if (!newTaskTitle.trim()) {
      alert("Görev başlığı gerekli");
      return;
    }
    if (!newTaskAssignee) {
      alert("Lütfen bir kullanıcı seçin");
      return;
    }
    try {
      setLoading(true);
      const newTask = await createTaskClient({
        project_id: projectData.id,
        title: newTaskTitle,
        assigned_to: newTaskAssignee
      });
      setTaskList([...taskList, newTask]);
      setNewTaskTitle("");
      setNewTaskAssignee("");
      setOpenTaskDialog(false);
    } catch (err) {
      alert("Görev ekleme hatası: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteTask(taskId) {
    if (!confirm("Görev silinecek. Devam et?")) return;
    try {
      await deleteTaskClient(taskId);
      setTaskList(taskList.filter(t => t.id !== taskId));
    } catch (err) {
      alert("Silme hatası: " + err.message);
    }
  }

  const statusColors = {
    "TODO": "#ff9500",
    "IN_PROGRESS": "#667eea",
    "DONE": "#28a745"
  };

  const statusLabels = {
    "TODO": "TODO",
    "IN_PROGRESS": "İşlemde",
    "DONE": "Tamamlandı"
  };

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => router.back()}
        sx={{ mb: 3 }}
      >
        Geri Dön
      </Button>

      <Card sx={{ mb: 4, background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white" }}>
        <CardContent>
          {editing ? (
            <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
              <TextField
                fullWidth
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                variant="outlined"
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "white",
                    "& fieldset": { borderColor: "rgba(255,255,255,0.5)" }
                  },
                  "& .MuiOutlinedInput-input::placeholder": { opacity: 0.7 }
                }}
              />
              <Button
                variant="contained"
                startIcon={<SaveIcon />}
                onClick={handleUpdate}
                disabled={loading}
                sx={{ background: "rgba(255,255,255,0.3)" }}
              >
                Kaydet
              </Button>
              <Button
                variant="contained"
                startIcon={<CancelIcon />}
                onClick={() => setEditing(false)}
                sx={{ background: "rgba(255,255,255,0.3)" }}
              >
                İptal
              </Button>
            </Box>
          ) : (
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
              {projectData.name}
            </Typography>
          )}

          {editing ? (
            <TextField
              fullWidth
              multiline
              rows={2}
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              variant="outlined"
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "white",
                  "& fieldset": { borderColor: "rgba(255,255,255,0.5)" }
                }
              }}
            />
          ) : (
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              {projectData.description || "Açıklama yok"}
            </Typography>
          )}
        </CardContent>
        <CardActions>
          {!editing && (
            <>
              <Button
                startIcon={<EditIcon />}
                onClick={() => setEditing(true)}
                sx={{ color: "white" }}
              >
                Düzenle
              </Button>
              <Button
                startIcon={<DeleteIcon />}
                onClick={() => setOpenDeleteDialog(true)}
                sx={{ color: "#ff6b6b" }}
              >
                Projeyi Sil
              </Button>
            </>
          )}
        </CardActions>
      </Card>

      <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
        <DialogTitle>Projeyi Sil?</DialogTitle>
        <DialogContent>
          <Typography>
            "{projectData.name}" projesini silmek istediğinize emin misiniz? Bu işlem geri alınamaz.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>İptal</Button>
          <Button
            onClick={handleDelete}
            disabled={loading}
            variant="contained"
            color="error"
          >
            {loading ? <CircularProgress size={24} /> : "Sil"}
          </Button>
        </DialogActions>
      </Dialog>

      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Görevler ({taskList.length})
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenTaskDialog}
            sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
          >
            Görev Ekle
          </Button>
        </Box>

        <Dialog open={openTaskDialog} onClose={() => setOpenTaskDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Yeni Görev</DialogTitle>
          <DialogContent sx={{ pt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              autoFocus
              fullWidth
              label="Görev Başlığı"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              variant="outlined"
            />
            <FormControl fullWidth>
              <InputLabel id="assignee-label">Atanacak Kişi</InputLabel>
              <Select
                labelId="assignee-label"
                value={newTaskAssignee}
                label="Atanacak Kişi"
                onChange={(e) => setNewTaskAssignee(e.target.value)}
                disabled={usersLoading}
              >
                {usersLoading ? (
                  <MenuItem disabled>
                    <CircularProgress size={20} sx={{ mr: 1 }} /> Yükleniyor...
                  </MenuItem>
                ) : users.length === 0 ? (
                  <MenuItem disabled>Kullanıcı bulunamadı</MenuItem>
                ) : (
                  users.map((u) => (
                    <MenuItem key={u.id} value={u.id}>
                      {u.name || u.email}
                    </MenuItem>
                  ))
                )}
              </Select>
              {!usersLoading && users.length === 0 && (
                <FormHelperText error>Kullanıcı listesi yüklenemedi</FormHelperText>
              )}
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenTaskDialog(false)}>İptal</Button>
            <Button
              onClick={handleAddTask}
              disabled={loading || !newTaskTitle.trim() || !newTaskAssignee}
              variant="contained"
              sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
            >
              {loading ? <CircularProgress size={24} /> : "Oluştur"}
            </Button>
          </DialogActions>
        </Dialog>

        {taskList.length === 0 ? (
          <Alert severity="info">Henüz görev yok. Yeni bir görev ekleyin.</Alert>
        ) : (
          <List sx={{ background: "white" }}>
            {taskList.map((t) => (
              <ListItem
                key={t.id}
                secondaryAction={
                  <IconButton
                    edge="end"
                    onClick={() => handleDeleteTask(t.id)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                }
                sx={{
                  mb: 1,
                  border: "1px solid #eee",
                  borderRadius: 1,
                  "&:hover": { background: "#f5f5f5" }
                }}
              >
                <ListItemText
                  primary={
                    <Link href={`/tasks/${t.id}`} style={{ color: "#667eea", textDecoration: "none" }}>
                      {t.title}
                    </Link>
                  }
                  secondary={
                    <Chip
                      label={statusLabels[t.status] || t.status}
                      size="small"
                      sx={{
                        background: statusColors[t.status] || "#ccc",
                        color: "white",
                        mt: 1
                      }}
                    />
                  }
                />
              </ListItem>
            ))}
          </List>
        )}
      </Box>
    </Box>
  );
}