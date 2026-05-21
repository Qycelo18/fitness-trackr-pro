import { useEffect, useState } from "react";
import { deleteRoutine, getRoutine } from "../api/routines";
import { useNavigate, useParams } from "react-router";
import { useAuth } from "../auth/AuthContext";
import SetForm from "../sets/SetForm";
import SetList from "../sets/SetList";

export default function RoutineDetails() {
  const [routine, setRoutine] = useState(null);
  const { id } = useParams();
  const [error, setError] = useState(null);
  const token = useAuth();
  const navigate = useNavigate();

  const tryDelete = async () => {
    try {
      await deleteRoutine(token, routine.id);
      navigate("/routines");
    } catch (error) {
      setError(error.message);
    }
  };

  const syncRoutine = async () => {
    const data = await getRoutine(id);
    setRoutine(data);
  };

  useEffect(() => {
    syncRoutine();
  }, [id]);

  if (!routine) return <p>Routine not found</p>;
  return (
    <div>
      <h1>{routine.name}</h1>
      <p>Created by {routine.creatorName}</p>
      <p>Goal: {routine.goal}</p>
      {token && <button onClick={tryDelete}>Delete Routine</button>}
      {error && <p role="alert">{error}</p>}

      <SetList sets={routine.sets} syncRoutine={syncRoutine} />
      {token && <SetForm routineId={id} syncRoutine={syncRoutine} />}
    </div>
  );
}
