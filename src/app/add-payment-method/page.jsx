import AddPaymentMethodForm from "@/components/stripe/AddPaymentMethodForm";

export const metadata = {
  title: "Add Payment Method | True Rate",
  description: "Securely add a new payment method using Stripe.",
};

export default function AddPaymentMethodPage() {
  return (
    <div className="container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-lg space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            Billing Settings
          </h1>
          <p className="text-muted-foreground">
            Manage your payment methods securely.
          </p>
        </div>

        <AddPaymentMethodForm />
      </div>
    </div>
  );
}
