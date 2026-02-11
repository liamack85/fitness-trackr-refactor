import { useNavigate, useParams } from "react-router";
import { useAuth } from "../auth/AuthContext";
import { useEffect, useState } from "react";
import { deleteActivity, getActivity } from "../api/activities";

export default function Details() {
  const { id } = useParams();
  const { token } = useAuth();
  const [activity, setActivity] = useState();
  const [error, setError] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    const syncActivity = async () => {
      const data = await getActivity(id);
      setActivity(data);
    };
    syncActivity();
  }, [id]);

  const tryDelete = async () => {
    setError(null);
    try {
      await deleteActivity(token, activity.id);
      navigate("/activities");
    } catch (e) {
      setError(e.message);
    }
  };

  if (!activity) return <p>...</p>;
  return (
    <article>
      <h2>{activity.name}</h2>
      <p>{activity.description}</p>
      <p>Trainer: {activity.creatorName}</p>
      {token && <button onClick={tryDelete}>Delete</button>}
      {error && <p role="alert">{error}</p>}
    </article>
  );
}
