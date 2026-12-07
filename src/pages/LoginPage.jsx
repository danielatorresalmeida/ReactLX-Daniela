import PageHeader from "../components/common/PageHeader";
import Login from "../components/auth/Login";

export default function LoginPage() {
  return (
    <>
      <PageHeader title="Login de demonstração" />

      <section className="exercise">
        <Login />
      </section>
    </>
  );
}