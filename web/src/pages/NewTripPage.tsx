import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { tripsApi, type NewTrip } from "../api/trips";
import { trackEvent } from "../analytics/pendo";
import { daysUntilStart, tripLengthDays } from "../analytics/tripMetrics";
import { TripForm } from "../components/TripForm";

/** Plans a new trip, then goes back to the trip list. */
export function NewTripPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const createTrip = async (trip: NewTrip) => {
    try {
      setError(null);
      const created = await tripsApi.create(trip);
      // Fires once the trip is saved, before going back to the trip list.
      trackEvent("trip_created", {
        tripId: created.id,
        travelers: trip.travelers,
        tripLengthDays: tripLengthDays(trip),
        daysUntilStart: daysUntilStart(trip),
        destination: trip.destination.slice(0, 100),
      });
      navigate("/trips");
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <>
      <TripForm heading="Plan a trip" submitLabel="Add trip" onSubmit={createTrip} />
      {error && <p className="error">{error}</p>}
    </>
  );
}
