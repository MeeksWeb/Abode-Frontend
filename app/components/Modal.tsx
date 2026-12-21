import { useState, type ChangeEvent, type FormEvent } from "react";
import { FiCalendar } from "react-icons/fi";
import type { Agent, Property } from "~/type";

type ModalProps = {
  setIsModalOpen: (value: boolean) => void;
  property: Property;
  agent?: Agent | null;
};

const Modal = ({ setIsModalOpen, property, agent }: ModalProps) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    date: "",
    time: "",
    message: "",
  });

  // prevent scheduling of a previous date
  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // prevent scheduling of a previous time
  const now = new Date();
  const currentTime = [
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
  ].join(":");

  const minTime = formData.date === minDate ? currentTime : undefined;

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/visits`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          propertyId: property.id,
          agentId: agent?.id,
          ...formData,
          status: "pending",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit visit request");
      } else {
        console.log("Visit request submitted successfully");
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error("Error submitting visit request:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      onClick={() => setIsModalOpen(false)}
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
        className="bg-white rounded-2xl p-5 w-full max-w-md max-h-[85vh] overflow-y-auto"
      >
        <div className="flex justify-end items-center">
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        {isSubmitted ? (
          <div className="pt-6 text-center">
            <div className="mx-auto mb-4 size-14 rounded-full bg-green-100 flex items-center justify-center">
              <FiCalendar className="text-green-600" size={26} />
            </div>

            <h3 className="text-lg font-semibold">
              Your request has been received!
            </h3>

            <p className="text-neutral-500 mt-2 text-sm">
              The agent will contact you to confirm your preferred visit date
              and time.
            </p>

            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="bg-primary text-white p-3 rounded-lg mt-8 w-full"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-semibold" id="modal-title">
              Schedule a Visit
            </h2>
            <p className="text-neutral-500 mt-2 text-sm">
              Arrange a visit with{" "}
              <span className="text-gray-800 font-medium ">{agent?.name}</span>{" "}
              to
              {"  "}
              <span className="text-primary font-medium ">
                {property.title}
              </span>{" "}
              property. Choose your preferred date and time.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium mb-2"
                >
                  Full name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border border-gray-200 rounded-lg p-2.5 outline-none focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium mb-2"
                >
                  Phone number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full border border-gray-200 rounded-lg p-2.5 outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="date"
                    className="block text-sm font-medium mb-2"
                  >
                    Preferred date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    min={minDate}
                    className="w-full border border-gray-200 rounded-lg p-2.5 outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="time"
                    className="block text-sm font-medium mb-2"
                  >
                    Preferred time
                  </label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    min={minTime}
                    className="w-full border border-gray-200 rounded-lg p-2.5 outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Additional message
                  <span className="text-gray-400 font-normal"> (Optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={2}
                  placeholder="Anything you'd like the agent to know?"
                  className="w-full border border-gray-200 rounded-lg p-2.5 outline-none resize-none focus:border-primary"
                />
              </div>

              {error && (
                <p className="text-sm text-red-500" role="alert">
                  {error}
                </p>
              )}

              <button
                disabled={isSubmitting}
                type="submit"
                className="w-full bg-primary text-white rounded-lg p-3 font-medium"
              >
                {isSubmitting ? " Submitting..." : "Request a Visit"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Modal;
