"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import DocumentForm from "../../../../components/document-form/DocumentForm";
import { DocumentFormValues } from "../../../../components/document-form/schema";
import { documentListApi } from "../../../../src/documentlist.api";

export default function EditDocumentPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [document, setDocument] = useState<DocumentFormValues | undefined>(
    undefined,
  );

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const data = await documentListApi.getById(params?.id as string);
        setDocument(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDocument();
  }, [params?.id]);

  const handleSubmit = async (values: DocumentFormValues) => {
    try {
      await documentListApi.update(params?.id as string, values);
      router.push("/documentlist");
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <p>Loading...</p>;

  return <DocumentForm defaultValues={document} onSubmit={handleSubmit} />;
}
