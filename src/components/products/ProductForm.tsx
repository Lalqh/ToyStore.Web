import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { ProductRequest } from "../../interfaces/ProductRequest";

interface ProductFormProps {
  initialData?: ProductRequest;
  onSubmit: (data: ProductRequest) => Promise<void>;
}

const ProductForm = ({
  initialData,
  onSubmit,
}: ProductFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ProductRequest>();

  const [imagePreview, setImagePreview] = useState<string>();

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  const submit = async (data: ProductRequest) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(submit)}>
      {/* Nombre */}
      <div className="mb-3">
        <label className="form-label">Nombre</label>

        <input
          className={`form-control ${errors.name ? "is-invalid" : ""}`}
          {...register("name", {
            required: "El nombre es obligatorio",
            maxLength: {
              value: 50,
              message: "Máximo 50 caracteres",
            },
          })}
        />

        <div className="invalid-feedback">
          {errors.name?.message}
        </div>
      </div>

      {/* Descripción */}
      <div className="mb-3">
        <label className="form-label">Descripción</label>

        <textarea
          rows={3}
          className={`form-control ${
            errors.description ? "is-invalid" : ""
          }`}
          {...register("description", {
            maxLength: {
              value: 100,
              message: "Máximo 100 caracteres",
            },
          })}
        />

        <div className="invalid-feedback">
          {errors.description?.message}
        </div>
      </div>

      {/* Edad */}
      <div className="mb-3">
        <label className="form-label">
          Edad recomendada
        </label>

        <input
          type="number"
          className={`form-control ${
            errors.ageRestriction ? "is-invalid" : ""
          }`}
          {...register("ageRestriction", {
            min: {
              value: 0,
              message: "La edad no puede ser menor a 0",
            },
            max: {
              value: 100,
              message: "La edad máxima es 100",
            },
            valueAsNumber: true,
          })}
        />

        <div className="invalid-feedback">
          {errors.ageRestriction?.message}
        </div>
      </div>

      {/* Compañía */}
      <div className="mb-3">
        <label className="form-label">
          Compañía
        </label>

        <input
          className={`form-control ${
            errors.company ? "is-invalid" : ""
          }`}
          {...register("company", {
            required: "La compañía es obligatoria",
            maxLength: {
              value: 50,
              message: "Máximo 50 caracteres",
            },
          })}
        />

        <div className="invalid-feedback">
          {errors.company?.message}
        </div>
      </div>

      {/* Precio */}
      <div className="mb-3">
        <label className="form-label">
          Precio
        </label>

        <input
          type="number"
          step="0.01"
          className={`form-control ${
            errors.price ? "is-invalid" : ""
          }`}
          {...register("price", {
            required: "El precio es obligatorio",
            min: {
              value: 1,
              message: "El precio debe ser mayor a 0",
            },
            valueAsNumber: true,
          })}
        />

        <div className="invalid-feedback">
          {errors.price?.message}
        </div>
      </div>

      {/* Imagen */}
      <div className="mb-4">
        <label className="form-label">
          Imagen
        </label>

        <input
          type="file"
          accept="image/*"
          className="form-control"
          onChange={(e) => {
            const file = e.target.files?.[0];

            if (!file) return;

            setValue("image", file, {
              shouldValidate: true,
              shouldDirty: true,
            });

            setImagePreview(
              URL.createObjectURL(file)
            );
          }}
        />
      </div>

      {imagePreview && (
        <div className="mb-4 text-center">
          <img
            src={imagePreview}
            alt="Vista previa"
            className="img-thumbnail"
            style={{
              maxHeight: "250px",
            }}
          />
        </div>
      )}

      <button
        type="submit"
        className="btn btn-primary w-100"
      >
        Guardar Producto
      </button>
    </form>
  );
};

export default ProductForm;