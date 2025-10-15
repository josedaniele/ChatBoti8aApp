import { useAdminService } from "../../Admin/adminServices";

export const useEntityHandlers = (): {
  readonly admin: {
    readonly create: ReturnType<typeof useAdminService>["createAdmin"];
    readonly update: ReturnType<typeof useAdminService>["updateAdmin"];
    readonly get: ReturnType<typeof useAdminService>["getAdminByEmail"];
  };
} => {
  const { createAdmin, updateAdmin, getAdminByEmail } = useAdminService();

  return {
    admin: { create: createAdmin, update: updateAdmin, get: getAdminByEmail },
  } as const;
};
