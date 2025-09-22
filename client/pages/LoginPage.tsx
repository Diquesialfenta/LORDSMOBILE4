import PlaceholderPage from "@/components/PlaceholderPage";

export default function LoginPage() {
  return (
    <PlaceholderPage
      title="Account Access"
      description="Login to your account or publish as guest."
      suggestions={[
        "Email and password login form",
        "Remember me and forgot password options",
        "Social login integration (Google, Facebook)",
        "Create new account registration form",
        "Guest publishing option with clear benefits",
        "Account verification process",
        "Password reset functionality",
        "Security guidelines and two-factor authentication"
      ]}
    />
  );
}
