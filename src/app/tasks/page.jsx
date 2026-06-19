"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { createTaskClient, getTasksClientAll, deleteTaskClient, createTaskServer } from "@/actions/task.actions";
import { getProjectsClient } from "@/actions/project.actions";
import { getUsersClient } from "@/actions/user.actions";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  CircularProgress,
  Alert
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AssignmentIcon from "@mui/icons-material/Assignment";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [assignedTo, setAssignedTo] = useState("");


  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [tasksData, projectsData, usersData] = await Promise.all([
          getTasksClientAll(),
          getProjectsClient(),
          getUsersClient()
        ]);
        setTasks(tasksData || []);
        setProjects(projectsData || []);
        setUsers(usersData || []);
      } catch (err) {
        console.error("Veri yüklenirken hata:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!projectId || !title) {
      alert("Lütfen proje ve görev başlığı girin");
      return;
    }
    try {
      setSubmitting(true);
      const newTask = await createTaskServer({
        project_id: projectId,
        title,
        assigned_to: assignedTo || null
      });
      setTasks([...tasks, newTask]);
      setTitle("");
      setProjectId("");
      setOpenDialog(false);
    } catch (err) {
      alert("Hata: " + err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Görev silinecek. Devam et?")) return;
    try {
      await deleteTaskClient(id);
      setTasks(tasks.filter(t => t.id !== id));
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

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
        <CircularProgress />
      </Box>
    );
  }



  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
            Görevler
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Tüm görevlerinizi yönetin
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
          sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
        >
          Görev Ekle
        </Button>
      </Box>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Yeni Görev</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Alert severity="info" sx={{ mb: 2 }}>
            Proje ID'sini <strong>/projects</strong> sayfasındaki projelerden kopyalayabilirsiniz.
          </Alert>
          <FormControl fullWidth margin="dense">
            <InputLabel>Proje Seç</InputLabel>
            <Select
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              label="Proje Seç"
            >
              {projects.map((p) => (
                <MenuItem key={p.id} value={p.id}>
                  {p.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth margin="dense">
            <InputLabel>Atanan Kişi (opsiyonel)</InputLabel>
            <Select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              label="Atanan Kişi (opsiyonel)"
            >
              <MenuItem value="">Atanmadı</MenuItem>
              {users.map((u) => (
                <MenuItem key={u.id} value={u.id}>
                  {u.name || u.email}
                </MenuItem>

              ))}
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="Görev Başlığı"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            margin="dense"
            variant="outlined"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>İptal</Button>
          <Button
            onClick={handleSubmit}
            disabled={submitting}
            variant="contained"
            sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
          >
            {submitting ? <CircularProgress size={24} /> : "Oluştur"}
          </Button>
        </DialogActions>
      </Dialog>

      {tasks.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: "center", py: 6 }}>
            <AssignmentIcon sx={{ fontSize: 64, color: "#ccc", mb: 2 }} />
            <Typography variant="h6" color="textSecondary">
              Henüz görev yok. Yeni bir görev oluşturun!
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <TableContainer component={Card}>
          <Table>
            <TableHead sx={{ background: "#f5f5f5" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Başlık</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Proje</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Durum</TableCell>
                <TableCell align="right" sx={{ fontWeight: "bold" }}>İşlemler</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tasks.map((t) => (
                <TableRow
                  key={t.id}
                  sx={{
                    "&:hover": { background: "#f9f9f9" },
                    "&:last-child td, &:last-child th": { border: 0 }
                  }}
                >
                  <TableCell>
                    <Link href={`/tasks/${t.id}`} style={{ color: "#667eea", textDecoration: "none" }}>
                      <Typography sx={{ fontWeight: "500" }}>
                        {t.title}
                      </Typography>
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={projects.find(p => p.id === t.project_id)?.name || t.project_id.substring(0, 8)}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={statusLabels[t.status] || t.status}
                      sx={{
                        background: statusColors[t.status] || "#ccc",
                        color: "white"
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      component={Link}
                      href={`/tasks/${t.id}`}
                      sx={{ color: "#667eea" }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(t.id)}
                      sx={{ color: "#f5576c" }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}
