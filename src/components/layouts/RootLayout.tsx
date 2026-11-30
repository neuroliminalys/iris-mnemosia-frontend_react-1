import { Link, Outlet, useNavigation } from "react-router";

export default function RootLayout() {
  const navigation = useNavigation();

  return (
    <>
      <nav>
        <Link to="/">Home</Link>
      </nav>
      {navigation.state === "loading" && <p>Loading...</p>}
      <main>
        <Outlet />
      </main>
      <footer>Test</footer>
    </>
  );
}
