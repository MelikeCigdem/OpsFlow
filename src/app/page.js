'use client';

import Link from "next/link";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import FolderIcon from "@mui/icons-material/Folder";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import TaskIcon from "@mui/icons-material/Task";
import SpeedIcon from "@mui/icons-material/Speed";
import GroupIcon from "@mui/icons-material/Group";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SecurityIcon from "@mui/icons-material/Security";

export default function Home() {
  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{ mb: 6, textAlign: "center" }}>
        <Typography variant="h3" sx={{ fontWeight: "bold", mb: 2, background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          OpsFlow'a Hoş Geldiniz
        </Typography>
        <Typography variant="h6" color="textSecondary" sx={{ mb: 4 }}>
          Projelerinizi ve görevlerinizi kolayca yönetin, takip edin ve tamamlayın
        </Typography>
        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
          <Button
            component={Link}
            href="/dashboard"
            variant="contained"
            size="large"
            sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
          >
            Dashboard'a Git
          </Button>
          <Button
            component={Link}
            href="/projects"
            variant="outlined"
            size="large"
          >
            Projelerinizi Keşfedin
          </Button>
        </Box>
      </Box>

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%", textAlign: "center" }}>
            <CardContent>
              <DashboardIcon sx={{ fontSize: 40, color: "#667eea", mb: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                Dashboard
              </Typography>
              <Typography variant="body2" color="textSecondary">
                İstatistikleri görüntüleyin
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%", textAlign: "center" }}>
            <CardContent>
              <FolderIcon sx={{ fontSize: 40, color: "#28a745", mb: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                Projeler
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Projelerinizi yönetin
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%", textAlign: "center" }}>
            <CardContent>
              <TaskIcon sx={{ fontSize: 40, color: "#ff9500", mb: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                Görevler
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Görevleri takip edin
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%", textAlign: "center" }}>
            <CardContent>
              <TrendingUpIcon sx={{ fontSize: 40, color: "#f5576c", mb: 1 }} />
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                Analitik
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Performansı izleyin
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Features Section */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                <SpeedIcon sx={{ fontSize: 32, color: "#667eea", mr: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  Hızlı ve Verimli
                </Typography>
              </Box>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon sx={{ color: "#28a745" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Anında güncelleme"
                    secondary="Tüm değişiklikler gerçek zamanlı senkronize olur"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon sx={{ color: "#28a745" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Kolay kullanım"
                    secondary="Sezgisel arayüz ile hızlıca öğrenebilirsiniz"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                <SecurityIcon sx={{ fontSize: 32, color: "#667eea", mr: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  Güvenli ve Güvenilir
                </Typography>
              </Box>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon sx={{ color: "#28a745" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Supabase ile korunan veri"
                    secondary="Enterprise-grade güvenlik ve şifreleme"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon sx={{ color: "#28a745" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="Her zaman erişilebilir"
                    secondary="99.9% çalışma süresi garantisi"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
