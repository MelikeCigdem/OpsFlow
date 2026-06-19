"use client";
import { useState } from "react";
import Link from "next/link";
import { createProjectClient, deleteProjectClient, createProjectServer } from "@/actions/project.actions";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CardActions,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Chip
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";

export default function ProjectsPageClient({ initialProjects }) {
  const [projects, setProjects] = useState(initialProjects || []);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      alert("Proje adı gerekli");
      return;
    }
    try {
      setLoading(true);
      const newProject = await createProjectServer({ name, description });
      setProjects([...projects, newProject]);
      setName("");
      setDescription("");
      setOpenDialog(false);
    } catch (err) {
      alert("Hata: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Proje silinecek. Devam et?")) return;
    try {
      await deleteProjectClient(id);
      setProjects(projects.filter(p => p.id !== id));
    } catch (err) {
      alert("Silme hatası: " + err.message);
    }
  }

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
            Projeler
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Tüm projelerinizi yönetin
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
          sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
        >
          Proje Ekle
        </Button>
      </Box>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Yeni Proje</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField
            autoFocus
            fullWidth
            label="Proje Adı"
            value={name}
            onChange={(e) => setName(e.target.value)}
            margin="dense"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Açıklama"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            margin="dense"
            variant="outlined"
            multiline
            rows={3}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>İptal</Button>
          <Button
            onClick={handleSubmit}
            disabled={loading}
            variant="contained"
            sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
          >
            {loading ? <CircularProgress size={24} /> : "Oluştur"}
          </Button>
        </DialogActions>
      </Dialog>

      <Grid container spacing={3}>
        {projects.length === 0 ? (
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ textAlign: "center", py: 6 }}>
                <FolderOpenIcon sx={{ fontSize: 64, color: "#ccc", mb: 2 }} />
                <Typography variant="h6" color="textSecondary">
                  Henüz proje yok. Yeni bir proje oluşturun!
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ) : (
          projects.map((p) => (
            <Grid item xs={12} sm={6} md={4} key={p.id}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
                    transform: "translateY(-4px)"
                  }
                }}
              >
                <CardContent sx={{ pb: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                    {p.name}
                  </Typography>
                  {p.description && (
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 2, minHeight: 40 }}>
                      {p.description}
                    </Typography>
                  )}
                  <Chip
                    label={`Kimlik: ${p.id.substring(0, 8)}...`}
                    size="small"
                    variant="outlined"
                  />
                </CardContent>
                <CardActions sx={{ pt: 0 }}>
                  <Button
                    component={Link}
                    href={`/projects/${p.id}`}
                    size="small"
                    startIcon={<EditIcon />}
                    sx={{ color: "#667eea" }}
                  >
                    Detay
                  </Button>
                  <Button
                    size="small"
                    startIcon={<DeleteIcon />}
                    onClick={() => handleDelete(p.id)}
                    sx={{ color: "#f5576c" }}
                  >
                    Sil
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </Box>
  );
}
