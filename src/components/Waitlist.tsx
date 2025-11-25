// import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
// import { ConfettiButton } from "./ui/confetti";
// interface FieldProps {
//   label: string;
//   id: string;
//   placeholder: string;
// }

// function Field({ label, id, placeholder }: FieldProps) {
//   return (
//     <div>
//       <label htmlFor={id} className="block mb-2 font-medium text-gray-600">
//         {label}
//       </label>

//       <input
//         id={id}
//         placeholder={placeholder}
//         required
//         className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50
//                    focus:ring-2 focus:ring-blue-600 outline-none"
//       />
//     </div>
//   );
// }

// export default function Waitlist() {
//   return (
//     <section id="waitlist" className="py-24">
//       <div className="max-w-xl mx-auto px-6">
//         <div className="p-10 rounded-3xl bg-white border border-gray-200 shadow-sm">
//           <div className="text-center mb-8">
//             <h2 className="text-4xl font-black mb-4">Join the Waitlist</h2>
//             <p className="text-gray-600 text-lg">
//               Be among the first to experience HealthIYO.
//             </p>
//           </div>

//           <form className="space-y-6">
//             <Field label="Full Name" id="name" placeholder="Enter your name" />
//             <Field label="Email" id="email" placeholder="your@email.com" />
//             <Field
//               label="Your Question"
//               id="question"
//               placeholder="Type here..."
//             />

//             <InteractiveHoverButton
//               type="submit"
//               className="w-full py-4 rounded-xl text-black text-center font-semibold
//                          "
//             >
//               Join Now
//             </InteractiveHoverButton>
//             <ConfettiButton>Confetti 🎉</ConfettiButton>
//           </form>

//           <p className="text-center text-sm text-gray-500 mt-4">
//             🔒 Your info stays private.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

// import { useForm } from "react-hook-form";
// import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
// import confetti from "canvas-confetti";

// interface FormValues {
//   name: string;
//   email: string;
//   question?: string;
// }

// interface FieldProps {
//   label: string;
//   id: keyof FormValues;
//   placeholder: string;
//   register: ReturnType<typeof useForm<FormValues>>["register"];
//   required?: boolean;
//   error?: string;
// }

// function Field({
//   label,
//   id,
//   placeholder,
//   register,
//   required,
//   error,
// }: FieldProps) {
//   return (
//     <div>
//       <label htmlFor={id} className="block mb-2 font-medium text-gray-700">
//         {label}
//       </label>

//       <input
//         id={id}
//         placeholder={placeholder}
//         {...register(id, { required })}
//         className={`w-full px-4 py-3 border rounded-xl bg-gray-50 outline-none
//           ${
//             error
//               ? "border-red-400 focus:ring-red-500"
//               : "border-gray-300 focus:ring-2 focus:ring-blue-600"
//           }
//         `}
//       />

//       {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
//     </div>
//   );
// }

// export default function Waitlist() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<FormValues>();

//   const onSubmit = (data: FormValues) => {
//     console.log("Form Submitted:", data);
//   };

//   const handleClick = () => {
//     const end = Date.now() + 3 * 1000; // 3 seconds
//     const colors = ["#a786ff", "#fd8bbc", "#eca184", "#f8deb1"];
//     const frame = () => {
//       if (Date.now() > end) return;
//       confetti({
//         particleCount: 2,
//         angle: 60,
//         spread: 55,
//         startVelocity: 60,
//         origin: { x: 0, y: 0.5 },
//         colors: colors,
//       });
//       confetti({
//         particleCount: 2,
//         angle: 120,
//         spread: 55,
//         startVelocity: 60,
//         origin: { x: 1, y: 0.5 },
//         colors: colors,
//       });
//       requestAnimationFrame(frame);
//     };
//     frame();
//   };

//   return (
//     <section id="waitlist" className="py-12">
//       <div className="max-w-xl mx-auto px-6">
//         <div className="p-10 rounded-3xl bg-white border border-gray-200 shadow-sm">
//           <div className="text-center mb-8">
//             <h2 className="text-4xl font-black mb-4">Join the Waitlist</h2>
//             <p className="text-gray-600 text-lg">
//               Be among the first to experience HealthIYO.
//             </p>
//           </div>

//           <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//             <Field
//               label="Full Name"
//               id="name"
//               placeholder="Enter your name"
//               register={register}
//               required={true}
//               error={errors.name?.message}
//             />

//             <Field
//               label="Email"
//               id="email"
//               placeholder="your@email.com"
//               register={register}
//               required={true}
//               error={errors.email?.message}
//             />

//             <Field
//               label="Your Question (Optional)"
//               id="question"
//               placeholder="Type here..."
//               register={register}
//               required={false}
//               error={undefined}
//             />

//             <InteractiveHoverButton
//               type="submit"
//               className="w-full py-4 rounded-xl font-semibold"
//               onClick={handleClick}
//             >
//               Join Now
//             </InteractiveHoverButton>
//           </form>

//           <p className="text-center text-sm text-gray-500 mt-4">
//             🔒 Your information stays private.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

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
      <label htmlFor={id} className="block mb-2 font-medium text-gray-700">
        {label}
      </label>

      <input
        id={id}
        placeholder={placeholder}
        {...register(id, { required })}
        className={`w-full px-4 py-3 border rounded-xl bg-gray-50 outline-none 
          ${
            error
              ? "border-red-400 focus:ring-red-500"
              : "border-gray-300 focus:ring-2 focus:ring-blue-600"
          }
        `}
      />

      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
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
      await fetch("https://formsubmit.co/dondhesaitushar177@gmail.com", {
        method: "POST",
        body: formData,
      });
      handleClick();
      toast.success("You have been added to the waitlist!");
    } catch (err) {
      console.log(err);
      toast.error("There has been a problem, Please try again.");
    }
  };

  const handleClick = () => {
    const end = Date.now() + 3 * 1000;
    const colors = ["#a786ff", "#fd8bbc", "#eca184", "#f8deb1"];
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
    <section id="waitlist" className="py-12">
      <div className="max-w-xl mx-auto px-6">
        <div className="p-10 rounded-3xl bg-white border border-gray-200 shadow-sm">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-black mb-4">Join the Waitlist</h2>
            <p className="text-gray-600 text-lg">
              Be among the first to experience HealthIYO.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
              type="submit"
              className="w-full py-4 rounded-xl font-semibold"
            >
              Join Now
            </InteractiveHoverButton>
          </form>

          <p className="text-center text-sm text-gray-500 mt-4">
            🔒 Your information stays private.
          </p>
        </div>
      </div>
    </section>
  );
}
