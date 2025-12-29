"use client";
import toast from "react-hot-toast";
import { FileUploadArea } from "@/components/dashboard/upload-new-scan/file-upload-area";
import { Button } from "@/components/ui/button";
import { useStore } from "@/hooks/useStore";
import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function DashboardContent() {
  const { apiCall } = useStore();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Set page title
  useEffect(() => {
    document.title = "TrueRate | Dashboard";
  }, []);

  useEffect(() => {
    const success = searchParams.get("success");
    const error = searchParams.get("error");

    if (success === "stripeconnected") {
      toast.success("Stripe connected successfully");
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.delete("success");
      router.replace(`/dashboard?${newParams.toString()}`);
    }
    if (error) {
      toast.error(error);
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.delete("error");
      router.replace(`/dashboard?${newParams.toString()}`);
    }
  }, [searchParams, router]);
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const dragCounter = useRef(0);
  function handleDragEnter(e) {
    e.preventDefault();
    dragCounter.current += 1;
    setIsDragging(true);
  }

  function handleDragLeave(e) {
    e.preventDefault();
    dragCounter.current -= 1;
    if (dragCounter.current === 0) {
      setIsDragging(false);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    dragCounter.current = 0;
    setIsDragging(false);
    // if (e.dataTransfer.files && e.dataTransfer.files[0]) {
    //   setFile(e.dataTransfer.files[0]);
    // }
  }

  async function uploadCsvApiHandler(onProgress) {
    if (!file) return;
    let merchantId = "18c4a4e6-a371-45ac-b89c-408281c2383c";

    const response = await apiCall.upload.quickUpload(
      file,
      merchantId,
      "auto",
      onProgress
    );

    if (response) {
      setIsDragging(false);
      setFile(null);
    }
  }
  return (
    <div
      className="relative h-full flex items-center justify-center p-4 md:p-8"
      onDragEnter={handleDragEnter}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="relative w-full max-w-5xl h-fit bg-white border border-border rounded-2xl shadow-lg flex items-center justify-center p-5">
        <FileUploadArea
          ref={fileInputRef}
          className={`${
            file || isDragging ? "visible" : "invisible"
          } absolute w-full z-50 max-w-5xl h-full flex flex-col items-center justify-center bg-white border border-border rounded-2xl shadow-lg p-5`}
          title="Drag & Drop October CSV"
          subtitle="Choose File or drag & drop"
          isDraggingFile={isDragging}
          uploadCsvApiHandler={uploadCsvApiHandler}
          setFile={setFile}
        />

        {/* Rest of your content */}
        <div className="max-w-2xl rounded-2xl p-8 md:p-12">
          <h1 className="text-center text-3xl md:text-4xl font-bold mb-4 text-black">
            Welcome to TrueRate!
          </h1>
          <p className="text-center text-base md:text-lg text-muted-foreground mb-8">
            Get started by analyzing your payment processing rates and discover
            potential savings.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 items-center justify-center">
            {apiCall?.account?.stripe_connection &&
            apiCall?.account?.stripe_connection?.connected ? (
              <button
                onClick={() => apiCall.account.disconnectStripeHandler()}
                className="max-w-46 w-46 min-w-32 h-12 text-red-500 font-bold border-2 border-red-500 rounded-md hover:bg-red-500/10 transition-colors duration-150 cursor-pointer"
              >
                Disconnect Stripe
              </button>
            ) : (
              <button
                onClick={() => apiCall.account.connectStripeHandler()}
                className="common_button_style_to_r max-w-46 w-46 min-w-32 cursor-pointer py-0 h-12"
              >
                Connect Stripe
              </button>
            )}
            <button
              onClick={() => {
                fileInputRef.current?.click();
                setIsDragging(true);
              }}
              className="max-w-46 w-46 min-w-32 h-12 text-accent font-bold border-2 border-accent rounded-md hover:bg-accent/10 transition-colors duration-150 cursor-pointer"
            >
              Upload CSV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardEntryPage() {
  return (
    <main className="h-full flex-1 overflow-auto bg-gray-100">
      <Suspense fallback={<div>Loading...</div>}>
        <DashboardContent />
      </Suspense>
    </main>
  );
}
