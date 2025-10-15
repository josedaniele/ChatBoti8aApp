import { useAdminService } from "../../Admin/adminServices";
import { useSuperAdminService } from "../../SuperAdmin/SuperAdminService";

export const useEntityHandlers = (): {
  readonly admin: {
    readonly create: ReturnType<typeof useAdminService>["createAdmin"];
    readonly update: ReturnType<typeof useAdminService>["updateAdmin"];
    readonly get: ReturnType<typeof useAdminService>["getAdminByEmail"];
  };
  readonly superAdmin: {
    readonly create: ReturnType<typeof useSuperAdminService>["createSuperAdmin"];
    readonly update: ReturnType<typeof useSuperAdminService>["updateSuperAdmin"];
    readonly get: ReturnType<typeof useSuperAdminService>["getSuperAdminByEmail"];
  };
} => {
  const { createAdmin, updateAdmin, getAdminByEmail } = useAdminService();
  const { createSuperAdmin, updateSuperAdmin, getSuperAdminByEmail} = useSuperAdminService();

  return {
    superAdmin: { create: createSuperAdmin, update: updateSuperAdmin, get: getSuperAdminByEmail },
    admin: { create: createAdmin, update: updateAdmin, get: getAdminByEmail },
  } as const;
};
