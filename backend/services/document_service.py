"""Document template filling and generation service."""
import os
from pathlib import Path

TEMPLATES_DIR = Path(__file__).parent.parent / "templates"

TEMPLATE_REGISTRY = {
    "consumer_complaint": {"name": "Consumer Complaint", "file": "consumer_complaint.docx"},
    "police_complaint": {"name": "Police Complaint", "file": "police_complaint.docx"},
    "rti_request": {"name": "RTI Request", "file": "rti_request.docx"},
    "legal_notice": {"name": "Legal Notice", "file": "legal_notice.docx"},
    "affidavit": {"name": "Affidavit", "file": "affidavit.docx"},
    "rental_agreement": {"name": "Rental Agreement", "file": "rental_agreement.docx"},
}


class DocumentService:
    def list_templates(self) -> list[dict]:
        return [
            {"id": k, "name": v["name"]}
            for k, v in TEMPLATE_REGISTRY.items()
        ]

    async def generate(self, template_id: str, fields: dict[str, str]) -> dict:
        template_info = TEMPLATE_REGISTRY.get(template_id)
        if not template_info:
            raise ValueError(f"Template {template_id} not found")

        import docx
        from docx.shared import Inches, Pt
        import io
        from utils.supabase import get_supabase_client

        # Create document dynamically
        doc = docx.Document()
        
        # Style document
        title_para = doc.add_paragraph()
        run = title_para.add_run(template_info["name"].upper())
        run.bold = True
        run.font.size = Pt(16)
        run.font.name = "Arial"
        title_para.alignment = 1 # Center

        doc.add_paragraph("\nThis document has been legally prepared and generated via Juris AI.\n")

        # Add fields
        doc.add_paragraph("DETAILS:")
        for key, val in fields.items():
            p = doc.add_paragraph()
            p.add_run(f"• {key.replace('_', ' ').title()}: ").bold = True
            p.add_run(val)

        doc.add_paragraph("\nIN WITNESS WHEREOF, the parties hereto have executed this document as of the date first written above.\n")
        
        p_sig = doc.add_paragraph("\n\n_______________________\nAuthorized Signature / Declarant")

        # Save to buffer
        buffer = io.BytesIO()
        doc.save(buffer)
        buffer.seek(0)
        file_bytes = buffer.read()

        # Save locally to static folder or upload to Supabase
        filename = f"{template_id}_generated.docx"
        sb = get_supabase_client()
        try:
            # Try uploading to Supabase
            res = sb.storage.from_("generated-docs").upload(
                filename, file_bytes, {"content-type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"}
            )
            # If public URL is available
            download_url = sb.storage.from_("generated-docs").get_public_url(filename)
        except Exception as e:
            print(f"⚠️ Failed to upload to Supabase Storage: {e}. Saving to local server directory instead.")
            # Ensure local build folder exists
            output_dir = Path("static/generated")
            output_dir.mkdir(parents=True, exist_ok=True)
            output_path = output_dir / filename
            with open(output_path, "wb") as f:
                f.write(file_bytes)
            download_url = f"/static/generated/{filename}"

        return {
            "downloadUrl": download_url,
            "message": f"Generated {template_info['name']} successfully.",
        }
