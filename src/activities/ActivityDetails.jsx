import { useParams, useNavigate } from "react-router";
import { getActivity, deleteActivity } from "../api/activities";
import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";

export default function ActivityDetails() {
  const [activity, setActivity] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const { token } = useAuth();
  const [error, setError] = useState(null);

  const tryDelete = async () => {
    setError(null);

    try {
      await deleteActivity(token, activity.id);
      navigate("/");
    } catch (e) {
      setError(e.message);
    }
  };

  const syncActivity = async () => {
    const data = await getActivity(id);
    setActivity(data);
  };

  useEffect(() => {
    syncActivity();
  }, [id]);

  if (!activity) return <p>Activity not found</p>;
  return (
    <div>
      <h1>{activity.name}</h1>
      <p>by {activity.creatorName}</p>
      <p>{activity.description}</p>
      {token && <button onClick={tryDelete}>Delete</button>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
