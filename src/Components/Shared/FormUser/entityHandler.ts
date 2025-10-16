import { useAdminService } from "../../Admin/adminServices";
import { useEnterpriseService } from "../../Enterprise/EnterpriseService";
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
  readonly enterprise: {
    readonly create: ReturnType<typeof useEnterpriseService>["createEnterprise"];
    readonly update: ReturnType<typeof useEnterpriseService>["updateEnterprise"];
    readonly get: ReturnType<typeof useEnterpriseService>["getEnterpriseByTaxID"];
  };

} => {
  const { createAdmin, updateAdmin, getAdminByEmail } = useAdminService();
  const { createSuperAdmin, updateSuperAdmin, getSuperAdminByEmail} = useSuperAdminService();
  const { createEnterprise, updateEnterprise, getEnterpriseByTaxID} = useEnterpriseService();

  return {
    superAdmin: { create: createSuperAdmin, update: updateSuperAdmin, get: getSuperAdminByEmail },
    admin: { create: createAdmin, update: updateAdmin, get: getAdminByEmail },
    enterprise: { create: createEnterprise, update: updateEnterprise, get: getEnterpriseByTaxID },
  } as const;
};
