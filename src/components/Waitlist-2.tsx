import { useForm } from "react-hook-form";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import confetti from "canvas-confetti";
import { toast } from "sonner";

interface FormValues {
  name: string;
  email: string;
  question?: string;
}

interface FieldProps {
  label: string;
  id: keyof FormValues;
  placeholder: string;
  register: ReturnType<typeof useForm<FormValues>>["register"];
  required?: boolean;
  error?: string;
}

function Field({
  label,
  id,
  placeholder,
  register,
  required,
  error,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block mb-1.5 text-sm font-semibold text-gray-700"
      >
        {label}
      </label>

      <input
        id={id}
        placeholder={placeholder}
        {...register(id, { required })}
        className={`w-full px-4 py-2.5 border rounded-xl bg-white outline-none transition-all duration-200
          ${
            error
              ? "border-red-300 focus:ring-2 focus:ring-red-400 focus:border-red-400"
              : "border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-300"
          }
        `}
      />

      {error && <p className="text-xs text-red-500 mt-1.5">{error}</p>}
    </div>
  );
}

export default function Waitlist() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  //FormSubmit Integration
  const onSubmit = async (data: FormValues) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("question", data.question || "");

    // FormSubmit hidden configs
    formData.append("_subject", "New Waitlist Signup!");
    formData.append("_captcha", "false");
    // Optional: redirect after successful submission
    // formData.append("_next", "https://your-redirect-url.com/success");

    try {
      await fetch("https://formsubmit.co/YOUR_EMAIL", {
        method: "POST",
        body: formData,
      });
      console.log(formData);
      handleClick();
      toast.success("You have been added to the waitlist!");
    } catch (err) {
      console.log(err);
      toast.error("There has been a problem, Please try again.");
    }
  };

  const handleClick = () => {
    const end = Date.now() + 3 * 1000;
    const colors = ["#3b82f6", "#60a5fa", "#93c5fd", "#dbeafe"];
    const frame = () => {
      if (Date.now() > end) return;
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        startVelocity: 60,
        origin: { x: 0, y: 0.5 },
        colors: colors,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        startVelocity: 60,
        origin: { x: 1, y: 0.5 },
        colors: colors,
      });
      requestAnimationFrame(frame);
    };
    frame();
  };

  return (
    <section
      id="waitlist"
      className="py-20 bg-gradient-to-b from-white via-blue-50/30 to-white relative overflow-hidden"
    >
      {/* Subtle decorative blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      <div className="max-w-lg mx-auto px-6 relative z-10">
        <div className="p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-blue-100 shadow-xl shadow-fuchsia-200">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-3">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-semibold text-blue-700">
                Limited Spots
              </span>
            </div>

            <h2 className="text-3xl font-black mb-2 bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
              Join the Waitlist
            </h2>
            <p className="text-gray-600 text-sm">
              Be among the first to experience HealthIYO.
            </p>
          </div>

          <div className="space-y-4">
            <Field
              label="Full Name"
              id="name"
              placeholder="Enter your name"
              register={register}
              required={true}
              error={errors.name?.message}
            />

            <Field
              label="Email"
              id="email"
              placeholder="your@email.com"
              register={register}
              required={true}
              error={errors.email?.message}
            />

            <Field
              label="Your Question (Optional)"
              id="question"
              placeholder="Type here..."
              register={register}
              required={false}
              error={undefined}
            />

            <InteractiveHoverButton
              onClick={handleSubmit(onSubmit)}
              className="w-full py-3 rounded-xl font-semibold text-center shadow-cyan-300 shadow-md"
            >
              Join Now
            </InteractiveHoverButton>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-4">
            <svg
              className="w-3.5 h-3.5 text-blue-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
            <span>Your information stays private</span>
          </div>
        </div>

        {/* Trust indicator */}
        <div className="mt-6 flex items-center justify-center gap-6 text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4 text-blue-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>No spam ever</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4 text-blue-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            <span>Early access perks</span>
          </div>
        </div>
      </div>
    </section>
  );
}
