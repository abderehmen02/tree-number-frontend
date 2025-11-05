import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { appConfig } from "../config/main";
import { useAuth } from "../store/auth";

type FormValues = {
  value: string;
};

export default function CreateRootNode() {
  const { register, handleSubmit, reset } = useForm<FormValues>();
  const { setToken } = useAuth();
  const mutation = useMutation({
    mutationFn: async (data: FormValues) => {
      const numericValue = Number(data.value);
      if (isNaN(numericValue)) {
        throw new Error("Value must be a number");
      }

      const response = await axios.post(
        `${appConfig.backendUrl}/tree-nodes/add-starting-node`,
        {
          value: numericValue,
        }
      );

      console.log("response", response);
      return response.data;
    },
    onSuccess: (node) => {
      reset();
    },
    onError: (err: any) => {
      console.log("error", err);
      if (err.response.status === 401) {
        setToken(null);
        localStorage.removeItem("token");
        alert("please login first!");
      }
      alert(err.message ?? "Something went wrong");
    },
  });

  return (
    <form
      onSubmit={handleSubmit((data) => mutation.mutate(data))}
      className="flex flex-col gap-2 p-4 border rounded w-fit"
    >
      <label className="font-medium">Enter Root Node Value:</label>

      <input
        type="number"
        {...register("value", { required: true })}
        className="border px-2 py-1 rounded"
        placeholder="e.g. 25"
      />

      <button
        type="submit"
        disabled={mutation.isPending}
        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {mutation.isPending ? "Creating..." : "Create Root Node"}
      </button>
    </form>
  );
}
