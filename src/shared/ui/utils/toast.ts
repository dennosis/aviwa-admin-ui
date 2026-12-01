import type { ReactNode } from "react";
import { type Id, type TypeOptions, toast } from "react-toastify";

const conditionalToast = (id: Id, component: ReactNode, type: TypeOptions) => {
  if (toast.isActive(id)) {
    toast.update(id, {
      render: component,
      type,
      autoClose: false,
    });
  } else {
    toast.error(component, {
      toastId: id,
      autoClose: 3000,
    });
  }
};

const successToast = (node: ReactNode) => {
  toast.success(node, {
    autoClose: 3000,
  });
};

const errorToast = (node: ReactNode) => {
  toast.error(node, {
    autoClose: 3000,
  });
};

export { successToast, errorToast, conditionalToast };
