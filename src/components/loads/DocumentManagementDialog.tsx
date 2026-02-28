import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileText, Upload, Download, Trash2, CheckCircle2 } from "lucide-react";

import { Load } from "@/data/mockData";

interface DocumentManagementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  load: Load | null;
}

const DocumentManagementDialog = ({ open, onOpenChange, load }: DocumentManagementDialogProps) => {
  if (!load) return null;

  const documents = [
    { id: 1, name: "Rate Confirmation.pdf", type: "PDF", size: "1.2 MB", status: "Verified", date: "Oct 24, 2023" },
    { id: 2, name: "Bill of Lading.pdf", type: "PDF", size: "2.5 MB", status: "Pending", date: "Oct 25, 2023" },
    { id: 3, name: "Proof of Delivery.png", type: "Image", size: "850 KB", status: "Missing", date: "-" },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-display text-lg flex items-center justify-between">
            <span>Documents for {load.id}</span>
            <Button size="sm" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <Upload className="h-4 w-4" />
              Upload Document
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          <div className="rounded-lg border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-secondary/50 border-b border-border">
                <tr>
                  <th className="p-3 text-left font-medium text-muted-foreground">Document Name</th>
                  <th className="p-3 text-left font-medium text-muted-foreground">Type</th>
                  <th className="p-3 text-left font-medium text-muted-foreground">Size</th>
                  <th className="p-3 text-left font-medium text-muted-foreground">Date Added</th>
                  <th className="p-3 text-left font-medium text-muted-foreground">Status</th>
                  <th className="p-3 text-right font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => (
                  <tr key={doc.id} className="border-b border-border/50 last:border-0 hover:bg-secondary/20 transition-colors">
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-primary" />
                        <span className="font-medium text-foreground">{doc.name}</span>
                      </div>
                    </td>
                    <td className="p-3 text-muted-foreground">{doc.type}</td>
                    <td className="p-3 text-muted-foreground">{doc.size}</td>
                    <td className="p-3 text-muted-foreground">{doc.date}</td>
                    <td className="p-3">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        doc.status === "Verified" ? "bg-success/10 text-success" :
                        doc.status === "Pending" ? "bg-warning/10 text-warning" :
                        "bg-destructive/10 text-destructive"
                      }`}>
                        {doc.status === "Verified" && <CheckCircle2 className="h-3 w-3" />}
                        {doc.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive/80">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DocumentManagementDialog;
