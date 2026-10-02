import { useEffect, useState } from "react";
import { ProtectRoute } from "../../services/authService.jsx";
import { useNavigate, Outlet } from "react-router-dom";
import { showLoader, hideLoader } from "../../ReduxToolkit/Store";
import { useDispatch } from "react-redux";

export default function ProtectedRoute() {
  const [authenticated, setAuthenticated] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const verifyUser = async () => {
      dispatch(showLoader());
      try {
        const result = await ProtectRoute();

        if (!result.authenticated) {
          navigate("/login");
        } else {
          setAuthenticated(true);
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        navigate("/login");
      } finally {
        dispatch(hideLoader());
      }
    };

    verifyUser();
  }, [dispatch, navigate]);

  // Only wait for this route's own check: pages below also toggle the global
  // loader, and unmounting them on every request would re-run their effects forever.
  // App renders the global <Loader /> meanwhile.
  return authenticated ? <Outlet /> : null;
}
