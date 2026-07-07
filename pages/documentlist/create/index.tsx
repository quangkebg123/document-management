"use client";

import { useRouter } from "next/navigation";
import DocumentForm from "../../../components/document-form/DocumentForm";
import { DocumentFormValues } from "../../../components/document-form/schema";
import { documentListApi } from "../../../src/documentlist.api";

export default function CreateDocumentPage() {
  const router = useRouter();

  const handleSubmit = async (data: DocumentFormValues) => {
    try {
      await documentListApi.create(data);
      router.push("/documentlist");
    } catch (error) {
      console.error(error);
    }
  };

  return <DocumentForm onSubmit={handleSubmit} />;
}
