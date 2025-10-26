import "./style.css";

type ToastType = "success" | "error" | "warning" | "info";

type StringToast = string;
type ObjectToast = {
    message: string;
    type?: ToastType;
    duration?: number; // milliseconds
    callback?: (id: string) => void; // callback when toast is clicked
};

type ToastArgs = StringToast | ObjectToast;

class Toast {
    private container: HTMLDivElement;

    private defaultDuration = 3000;
    private defaultType: ToastType = "success";
    private defaultToastObject: Omit<ObjectToast, "message"> = {
        type: this.defaultType,
        duration: this.defaultDuration,
    }

    constructor() {
        this.container = this.getOrCreateToastContainer();
    }

    getOrCreateToastContainer(): HTMLDivElement {
        const container = document.querySelector<HTMLDivElement>(".toast-container");
        if (container) {
            return container;
        }
        const newContainer = document.createElement("div");
        newContainer.className = "toast-container";
        document.body.appendChild(newContainer);
        return newContainer;
    }

    getDefaultToastObject(replace: Partial<ObjectToast> = {}): ObjectToast {
        if (!replace.message) {
            throw new Error("message is required");
        }
        const message = replace.message;
        return {
            ...this.defaultToastObject,
            message,
            ...replace,
        };
    }

    createToast(args: ObjectToast): HTMLDivElement {
        const toast = document.createElement("div");
        toast.className = "toast";
        toast.innerText = args.message;
        toast.id = `toast-${Date.now()}`;

        if (args.callback) {
            toast.addEventListener("click", () => {
                args.callback?.(toast.id);
            });
        }

        setTimeout(
            () => {
                toast.remove();
            },
            args.duration || this.defaultDuration
        );

        return toast;
    }

    showStringToast(message: string) {
        const toast = this.createToast(this.getDefaultToastObject({ message }));

        this.container.appendChild(toast);
    }

    showObjectToast(args: ObjectToast) {
        const toast = this.createToast(args);

        this.container.appendChild(toast);
    }

    show(args: ToastArgs) {
        if (typeof args === "string") {
            this.showStringToast(args);
        } else {
            this.showObjectToast(args);
        }
    }
}

export function toast(args: ToastArgs) {
    const toast = new Toast();
    toast.show(args);
}