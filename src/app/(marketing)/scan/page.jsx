import AddMonthlyMonitoring from "@/components/scan/add-monthly-monitoring";
import RunPaymentScan from "@/components/scan/run-payment-scan";
import DataSecurity from "@/components/scan/data-security";
import ComparisonTable from "@/components/scan/comparison-table";
import PurchaseFullReport from "@/components/scan/purchase-full-report";
import ConnectOrUpload from "@/components/scan/connect-or-upload";
import CommonQuestions from "@/components/scan/common-questions";
import Navbar from "@/components/landing/navbar";
import Footer from "@/components/landing/footer";

export const metadata = {
  title: "TrueRate | Scan",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
        <RunPaymentScan />
        <PurchaseFullReport />
        <AddMonthlyMonitoring />
        <ComparisonTable />
        <ConnectOrUpload />
        <CommonQuestions />
        <DataSecurity />
      </div>
      <Footer />
    </main>
  );
}
