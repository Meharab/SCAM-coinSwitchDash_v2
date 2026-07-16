import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import useApi from "@/hooks/useApi";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import { getFullName } from "@/lib/utils";
import { buildAddServicesAndProductsItemUid } from "@/app/(auth)/catalog/packages/create/AddServicesAndProducts";

export const INITIAL_PACKAGE_SUMMARY = {
  subtotal: 0,
  discount: 0,
  tax: 0,
  total: 0,
  tip_amount: 0,
  tip_base_amount: 0,
  deposit_total: 0,
  collected_deposit_total: 0,
  additional_deposit_due: 0,
  remaining_balance: 0,
  refund_due_amount: 0,
  refundable_amount: 0,
  refund_summary: null,
  user_tips: [],
};

const parseTipOptions = (value) => {
  try {
    if (Array.isArray(value)) {
      return value;
    }

    return value ? JSON.parse(value) : [];
  } catch (error) {
    return [];
  }
};

const mapAppointmentServiceToQuickSaleItem = (item = {}) => ({
  ...item,
  id: item.service_option_id ?? item.id,
  service_option_id: item.service_option_id ?? item.id,
  type: "services",
  name: item.name,
  price: Number(item.price || 0),
  quantity: Number(item.quantity || 1),
  discount_type: null,
  discount: 0,
  uid: buildAddServicesAndProductsItemUid({
    type: "services",
    catalogId: item.service_option_id ?? item.id,
  }),
  user_id: item.user_id
    ? String(item.user_id)
    : item?.service_users?.[0]?.id
      ? String(item.service_users[0].id)
      : "",
  user: item?.user ?? null,
  users: item?.service_users ?? item?.users ?? [],
});

const mapAppointmentServicesToQuickSaleItems = (items = []) =>
  items.map((item) => mapAppointmentServiceToQuickSaleItem(item));

const DEFAULT_TIP_CALCULATION_SETTINGS = {
  tip_on_services: true,
  tip_on_products: true,
  tip_on_packages: true,
};

const isTipEligibleItemType = (type, tipCalculationSettings) => {
  const normalizedType = String(type || "").toLowerCase();
  const settings = tipCalculationSettings || DEFAULT_TIP_CALCULATION_SETTINGS;

  if (normalizedType === "services") {
    return settings.tip_on_services !== false;
  }

  if (normalizedType === "products") {
    return settings.tip_on_products !== false;
  }

  if (normalizedType === "packages") {
    return settings.tip_on_packages !== false;
  }

  return false;
};

const buildQuickSaleUserTips = ({
  currentUserTips = {},
  quickSalesItems = [],
  resolvedTipAmount = 0,
  tipType = "percentage",
  tipCalculationSettings = DEFAULT_TIP_CALCULATION_SETTINGS,
}) => {
  if (resolvedTipAmount <= 0) return null;

  const excludedUserIds = new Set();
  const userItemTotals = {};
  let grandTotal = 0;

  for (const item of quickSalesItems || []) {
    if (!item?.user_id) continue;
    if (
      tipType === "percentage" &&
      !isTipEligibleItemType(item?.type, tipCalculationSettings)
    ) {
      continue;
    }

    const userId = String(item.user_id);
    if (
      Object.prototype.hasOwnProperty.call(currentUserTips, userId) &&
      Number(currentUserTips[userId] || 0) <= 0
    ) {
      excludedUserIds.add(userId);
      continue;
    }

    const itemPrice =
      item?.type === "products"
        ? (item?.retail_cost ?? item?.price)
        : item?.price;
    const itemTotal = Number(itemPrice || 0) * Number(item.quantity || 1);
    userItemTotals[userId] = (userItemTotals[userId] || 0) + itemTotal;
    grandTotal += itemTotal;
  }

  if (!grandTotal) return null;

  const nextUserTips = {};

  for (const userId in currentUserTips) {
    if (excludedUserIds.has(userId)) {
      nextUserTips[userId] = Number(currentUserTips[userId] || 0);
    }
  }

  for (const userId in userItemTotals) {
    const subtotal = userItemTotals[userId];
    nextUserTips[userId] = Number(
      ((resolvedTipAmount * subtotal) / grandTotal).toFixed(2),
    );
  }

  return nextUserTips;
};

export const useQuickSaleAction = ({
  packageId,
  setPackageId,
  packages,
  salesHistoryId,
  setSalesSummary,
  setSalesHistoryId,
  setIsCalendarSidebarOpen,
  appointmentAction,
  waitListAction,
  fetchCalendar,
  refreshAppointmentsList,
  selectedLocationId = null,
  locationsList = [],
  isLocationsLoading = false,
  isCalendarSidebarOpen,
}) => {
  const {
    appointmentDetails = {},
    screen: linkedAppointmentScreen,
    setScreen: setLinkedAppointmentScreen,
    form: appointmentForm,
  } = appointmentAction || {};

  const api = useApi();
  const { status } = useSession();

  const [loading, setLoading] = useState(false);

  const [isConfirmationDelete, setIsConfirmationDelete] = useState(false);
  const [addServicesAndProducts, setAddServicesAndProducts] = useState({
    isOpen: false,
    initialTab: "services",
  });

  const [users, setUsers] = useState([]);
  const [clients, setClients] = useState([]);

  const [isQuickSaleSidebarOpen, setIsQuickSaleSidebarOpen] = useState({
    isOpen: false,
    screen: "quick-sale",
    id: null,
  });

  const [isClientViewOpen, setIsClientViewOpen] = useState(false);
  const [clientEditId, setClientEditId] = useState(null);

  const [isTaxesOpen, setIsTaxesOpen] = useState(false);
  const [isTipsOpen, setIsTipsOpen] = useState(false);
  const [packageSummary, setPackageSummary] = useState(INITIAL_PACKAGE_SUMMARY);

  const [isEditPackageModalOpen, setIsEditPackageModalOpen] = useState(false);
  const [isDiscountOpen, setIsDiscountOpen] = useState(false);

  const [recalculateInvoiceSummary, setRecalculateInvoiceSummary] =
    useState(false);

  const [screen, setScreen] = useState("payment");

  const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
  const [tipOptions, setTipOptions] = useState([]);
  const [tipCalculationSettings, setTipCalculationSettings] = useState(
    DEFAULT_TIP_CALCULATION_SETTINGS,
  );

  const [quickSaleEditId, setQuickSaleEditId] = useState(null);
  const effectiveEditId = salesHistoryId || quickSaleEditId;

  const [isRefundModalOpen, setIsRefundModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isPaymentMethodPopoverOpen, setIsPaymentMethodPopoverOpen] =
    useState(false);
  const [showPaymentMethods, setShowPaymentMethods] = useState(false);

  const [refundData, setRefundData] = useState({
    refund_amount: "",
    refund_mode: "original_payment_methods",
    refund_summary: null,
  });

  const [isAddCard, setIsAddCard] = useState(false);
  const [isCardOnFile, setIsCardOnFile] = useState(false);
  const [stripeData, setStripeData] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [paymentMethodOptions, setPaymentMethodOptions] = useState([]);
  const [isLoadingOptions, setIsLoadingOptions] = useState(false);

  const packageFormSchema = z
    .object({
      client_id: z.coerce.string().optional(),
      location_id: z.coerce.string().optional(),
      user_id: z.coerce.string().optional(),
      price: z.coerce.number().optional(),
      quantity: z.coerce.number().optional(),
      selected_client: z.object({}).passthrough().optional(),
      selected_item: z.object({}).passthrough().optional(),
      quickSalesItems: z
        .array(
          z
            .object({
              user_id: z
                .string()
                .nullable()
                .refine((val) => val !== null && val !== "", {
                  message: "Please select a provider",
                }),
            })
            .passthrough(),
        )
        .min(1, "At least one item is required"),

      taxes: z
        .object({
          retailSalesTax: z.boolean().default(true),
          serviceSalesTax: z.boolean().default(true),
        })
        .optional(),
      discountType: z.enum(["amount", "percentage"]),
      discountValue: z.any(),
      tip_type: z.enum(["amount", "percentage"]),
      tip_amount: z.coerce.number(),
      default_tip_percentage: z.coerce.number().optional(),
      cart_payment: z.object({}).passthrough().optional(),
      deposit_payments: z.array(z.object({}).passthrough()).optional(),
      shouldAddTips: z.boolean().default(false),
      refunds: z.array(z.object({}).passthrough()).optional(),
      is_refundable: z.boolean().default(false),
      user_tips: z.object({}).passthrough().optional(),
      payment_mode: z.enum(["cash", "online"]),
      tipModalSource: z.enum(["payment", "row"]).nullable().optional(),
    })
    .superRefine((data, ctx) => {
      if (!selectedLocationId && !data.location_id) {
        ctx.addIssue({
          path: ["location_id"],
          message: "Location is required",
          code: z.ZodIssueCode.custom,
        });
      }

      if (data.quantity < 1) {
        ctx.addIssue({
          path: ["quantity"],
          message: "Quantity must be greater than or equal to 1",
          code: z.ZodIssueCode.custom,
        });
      }

      if (data.quantity > 9999) {
        ctx.addIssue({
          path: ["quantity"],
          message: "Quantity must be less than or equal to 9999",
          code: z.ZodIssueCode.custom,
        });
      }
    });

  const form = useForm({
    resolver: zodResolver(packageFormSchema),
    mode: "onChange",
    defaultValues: {
      client_id: "",
      location_id: selectedLocationId ? String(selectedLocationId) : "",
      selected_client: {},
      selected_item: {},
      quickSalesItems: [],

      taxes: {
        retailSalesTax: true,
        serviceSalesTax: true,
      },
      discountType: "amount",
      discountValue: "",
      tip_amount: 0,
      tip_type: "percentage",
      default_tip_percentage: 0,
      cart_payment: {},
      deposit_payments: [],
      shouldAddTips: false,

      user_tips: {},
      payment_mode: "cash",
      tipModalSource: null,
    },
  });

  const { setValue, reset, control } = form;

  const [
    quickSalesItems,
    formLocationId,
    taxes,
    discountType,
    discountValue,
    tip_amount,
    tip_type,
    shouldAddTips,
  ] = useWatch({
    control,
    name: [
      "quickSalesItems",
      "location_id",
      "taxes",
      "discountType",
      "discountValue",
      "tip_amount",
      "tip_type",
      "shouldAddTips",
    ],
  });

  const effectiveSelectedLocationId = formLocationId
    ? Number(formLocationId)
    : selectedLocationId
      ? Number(selectedLocationId)
      : null;
  const hasResolvedSelectedLocation =
    !isLocationsLoading &&
    (Boolean(effectiveSelectedLocationId) || locationsList.length === 0);

  const canBootstrapQuickSale = Boolean(
    ["calendar-quick-sales", "cart-details"].includes(
      isCalendarSidebarOpen?.screen,
    ) ||
    isQuickSaleSidebarOpen?.isOpen ||
    linkedAppointmentScreen === "checkout" ||
    packageId ||
    effectiveEditId,
  );

  const clientDetail = useWatch({
    control: form.control,
    name: "selected_client",
  });

  useEffect(() => {
    if (
      isQuickSaleSidebarOpen?.isOpen &&
      isQuickSaleSidebarOpen?.id &&
      isQuickSaleSidebarOpen?.source !== "package-quick-sales"
    ) {
      clientSelect(isQuickSaleSidebarOpen?.id);
    }
  }, [
    isQuickSaleSidebarOpen?.id,
    isQuickSaleSidebarOpen?.isOpen,
    isQuickSaleSidebarOpen?.source,
    clients,
  ]);

  useEffect(() => {
    if (clientDetail?.id) {
      fetchPaymentMethods();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAddCard, isCardOnFile]);

  useEffect(() => {
    if (status === "loading") return;
    if (!canBootstrapQuickSale) return;
    fetchClients();
  }, [canBootstrapQuickSale, status]);

  useEffect(() => {
    if (status === "loading") return;
    if (!canBootstrapQuickSale) return;
    if (!hasResolvedSelectedLocation) return;
    fetchCheckoutSettings();
  }, [
    canBootstrapQuickSale,
    hasResolvedSelectedLocation,
    effectiveSelectedLocationId,
    isLocationsLoading,
    locationsList.length,
    status,
  ]);

  useEffect(() => {
    if (status === "loading") return;
    if (!canBootstrapQuickSale) return;
    if (!hasResolvedSelectedLocation) return;
    fetchUsers();
  }, [
    canBootstrapQuickSale,
    effectiveSelectedLocationId,
    hasResolvedSelectedLocation,
    isLocationsLoading,
    locationsList.length,
    status,
  ]);

  useEffect(() => {
    if (status === "loading") return;
    if (!effectiveEditId) return;

    fetchCartShow(effectiveEditId);
  }, [effectiveEditId, status]);

  // package related
  useEffect(() => {
    if (!packageId || !packages?.length) return;

    const selectedPackage = packages.find((p) => p.id === packageId);
    if (!selectedPackage) return;

    const formattedItems = [
      {
        id: selectedPackage.id,
        package_id: selectedPackage.id,
        type: "packages",
        name: selectedPackage.name,
        price: Number(selectedPackage.price || 0),
        quantity: 1,
        discount_type: null,
        discount: 0,
        uid: buildAddServicesAndProductsItemUid({
          type: "packages",
          catalogId: selectedPackage.id,
        }),
        user_id: selectedPackage?.user_id
          ? String(selectedPackage.user_id)
          : users?.length > 0
            ? String(users[0]?.id)
            : null,
        users: users,
        package_items: selectedPackage?.package_items,
      },
    ];

    setValue("quickSalesItems", formattedItems);
    setRecalculateInvoiceSummary(true);
  }, [packageId, packages, users]);

  // appointment
  useEffect(() => {
    if (linkedAppointmentScreen !== "checkout") return;
    if (!appointmentDetails?.id) return;

    const { client, appointment_items } = appointmentDetails;

    if (client) {
      setValue("selected_client", {
        ...client,
        label: `${client.first_name ?? ""} ${client.last_name ?? ""}`,
        value: client.id,
      });

      setValue("client_id", String(client.id), {
        shouldValidate: true,
      });
    }

    if (appointment_items?.length) {
      const formattedItems =
        mapAppointmentServicesToQuickSaleItems(appointment_items);

      setValue("quickSalesItems", formattedItems);
      if (linkedAppointmentScreen === "checkout") {
        setRecalculateInvoiceSummary(true);
      }
    }
  }, [appointmentDetails, linkedAppointmentScreen, setValue]);

  // Keep Quick Sale cart services in sync with Appointment services.
  // Whenever services are added, removed, or updated in the appointment form,
  // update quickSalesItems and trigger invoice recalculation.
  useEffect(() => {
    if (linkedAppointmentScreen !== "checkout" || !appointmentForm) return;

    const syncServices = () => {
      const services = appointmentForm.getValues("services_options") || [];
      setValue(
        "quickSalesItems",
        mapAppointmentServicesToQuickSaleItems(services),
      );
      setRecalculateInvoiceSummary(true);
    };

    syncServices();

    const subscription = appointmentForm.watch((_, { name }) => {
      if (name?.startsWith("services_options")) {
        syncServices();
      }
    });

    return () => subscription.unsubscribe();
  }, [appointmentForm, linkedAppointmentScreen]);

  useEffect(() => {
    if (!recalculateInvoiceSummary) return;

    if (!quickSalesItems.length) {
      setPackageSummary(INITIAL_PACKAGE_SUMMARY);
      setRecalculateInvoiceSummary(false);
      return;
    }

    const timer = setTimeout(async () => {
      const summary = await fetchPackageSummary();
      if (summary) {
        setPackageSummary({
          ...summary,
          user_tips: summary?.user_tips || [],
        });
      }
      setRecalculateInvoiceSummary(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [recalculateInvoiceSummary]);

  useEffect(() => {
    if (effectiveEditId) return;
    if (!quickSalesItems?.length) return;
    if (!effectiveSelectedLocationId) return;

    setRecalculateInvoiceSummary(true);
  }, [effectiveEditId, effectiveSelectedLocationId, quickSalesItems]);

  useEffect(() => {
    if (!shouldAddTips) return;

    const currentUserTips = form.getValues("user_tips") || {};
    const baseAmount = Number(packageSummary?.tip_base_amount || 0);
    const resolvedTipAmount =
      tip_type === "percentage"
        ? (baseAmount * Number(tip_amount || 0)) / 100
        : Number(tip_amount || 0);

    const nextUserTips = buildQuickSaleUserTips({
      currentUserTips,
      quickSalesItems,
      resolvedTipAmount,
      tipType: tip_type,
      tipCalculationSettings,
    });
    if (!nextUserTips) return;

    const currentTipsString = JSON.stringify(currentUserTips);
    const nextTipsString = JSON.stringify(nextUserTips);
    if (currentTipsString === nextTipsString) return;

    setValue("user_tips", nextUserTips, {
      shouldDirty: true,
      shouldValidate: false,
    });
    setRecalculateInvoiceSummary(true);
  }, [
    form,
    packageSummary?.tip_amount,
    packageSummary?.total,
    quickSalesItems,
    setValue,
    shouldAddTips,
    tip_amount,
    tipCalculationSettings,
    tip_type,
  ]);

  const fetchPaymentMethods = async (overrideClientId = null) => {
    const targetClientId = overrideClientId || clientDetail?.id;

    if (!targetClientId) {
      setPaymentMethodOptions([]);
      setStripeData(null);
      return [];
    }
    try {
      setIsLoadingOptions(true);
      const { data } = await api.get(
        `/api/get-client-payment-methods/${targetClientId}`,
      );

      const response = data?.data;
      if (response) {
        setPaymentMethodOptions(response?.payment_methods);
        setStripeData(response?.stripe_data);
        return response?.payment_methods || [];
      }

      return [];
    } catch (error) {
      toast.error("Error fetching invoice:", error);
      return [];
    } finally {
      setIsLoadingOptions(false);
    }
  };

  const fetchCheckoutSettings = async () => {
    try {
      const locations =
        Array.isArray(locationsList) && locationsList.length > 0
          ? locationsList
          : [];

      if (locations.length === 0) {
        if (isLocationsLoading) return;

        const { data } = await api.post(`api/locations`, {
          search: "",
          with_users_only: true,
        });

        locations.push(...(data?.data?.locations ?? []));
      }

      const activeLocation =
        locations.find(
          (location) =>
            Number(location?.id) === Number(effectiveSelectedLocationId),
        ) ?? locations[0];
      const checkoutData = activeLocation?.preference;

      const parsedOptions = parseTipOptions(
        checkoutData?.customized_tips_options,
      );

      const defaultTip = Number(checkoutData?.default_tip_percentage || 0);

      setTipOptions(parsedOptions);
      setTipCalculationSettings({
        tip_on_services: checkoutData?.tip_on_services ?? true,
        tip_on_products: checkoutData?.tip_on_products ?? true,
        tip_on_packages: checkoutData?.tip_on_packages ?? true,
      });

      setValue("default_tip_percentage", defaultTip);
      if (defaultTip > 0 && !form.getValues("tip_amount")) {
        setValue("tip_amount", defaultTip);
        setValue("tip_type", "percentage");
        setValue("shouldAddTips", true);
        setRecalculateInvoiceSummary(true);
      }
    } catch (error) {
      console.error("Failed to fetch checkout settings", error);
    }
  };

  const fetchPackageSummary = async () => {
    try {
      const rawUserTips = form.getValues("user_tips") || {};

      const userTips = Object.fromEntries(
        Object.entries(rawUserTips)
          .filter(([_, value]) => value !== undefined && value !== null)
          .map(([key, value]) => [key, Number(value || 0)]),
      );

      const hasUserTips = Object.values(userTips).some((v) => v > 0);

      const payload = {
        ...(effectiveSelectedLocationId
          ? { location_id: Number(effectiveSelectedLocationId) }
          : {}),
        items: quickSalesItems.map((item) => ({
          id:
            item.service_option_id ||
            item.product_id ||
            item.package_id ||
            item?.id,
          type: item.type,
          quantity: Number(item.quantity || 1),
          price: Number(
            item?.type === "products"
              ? (item?.retail_cost ?? item?.price)
              : item?.price,
          ),
          user_id: item?.user_id ? Number(item.user_id) : null,
        })),

        discount: Number(discountValue || 0),
        discount_type: discountType,

        service_sales_tax: taxes?.serviceSalesTax ?? false,
        retail_sales_tax: taxes?.retailSalesTax ?? false,

        tip_amount: hasUserTips ? 0 : Number(tip_amount || 0),
        tip_type: hasUserTips ? null : tip_type || null,

        user_tips: hasUserTips ? userTips : {},
        ...(appointmentDetails?.id
          ? { appointment_id: appointmentDetails.id }
          : {}),
      };

      const { data } = await api.post("/api/get-calculation-summary", payload);

      const calculationData = data?.data || {};
      return calculationData;
    } catch (error) {
      toast.error("Failed to fetch package summary");
    }
  };

  const fetchCartShow = async (id) => {
    try {
      setLoading(true);

      const { data } = await api.get(`/api/show-cart/${id}`);

      const cart = data?.data;
      if (!cart) return;

      if (cart.client) {
        setValue("selected_client", {
          ...cart.client,
          label: `${cart.client.first_name ?? ""} ${cart.client.last_name ?? ""}`,
          value: cart.client.id,
        });
      }

      const formattedItems =
        cart.cart_items?.map((item, index) => ({
          id: item.itemable_id,
          type: item.type,
          name: item.name,
          price: Number(item.price),
          quantity: Number(item.quantity),
          discount_type: item.discount_type,
          discount: item.discount,
          has_packages_or_memberships:
            item.has_packages_or_memberships ?? false,
          uid: buildAddServicesAndProductsItemUid({
            type: item?.type,
            catalogId: item?.itemable_id ?? item?.id,
            ...(cart?.type === "appointments"
              ? { instanceId: item?.id ?? index }
              : {}),
          }),
          user_id: item?.user_id ?? null,
          user: item?.user ?? null,
        })) || [];

      setValue("quickSalesItems", formattedItems);

      const summaryData = {
        subtotal: Number(cart.subtotal || 0),
        discount: Number(cart.discount_amount || 0),
        tax: Number(cart.tax_amount || 0),
        total: Number(cart.total || 0),
        tip_amount: Number(cart?.tip_amount || 0),
        tip_base_amount: Number(cart?.tip_base_amount || 0),
        deposit_total: Number(
          cart?.appointment_deposit_summary?.required_deposit_total || 0,
        ),
        collected_deposit_total: Number(
          cart?.appointment_deposit_summary?.collected_deposit_total || 0,
        ),
        additional_deposit_due: Number(
          cart?.appointment_deposit_summary?.additional_deposit_due || 0,
        ),
        remaining_balance:
          cart?.appointment_deposit_summary?.remaining_balance != null
            ? Number(cart.appointment_deposit_summary.remaining_balance)
            : Number(cart.total || 0),
        refund_due_amount: Number(
          cart?.refund_due_amount ||
            cart?.refund_summary?.refund_due_amount ||
            0,
        ),
        refundable_amount: Number(cart?.refundable_amount || 0),
        refund_summary: cart?.refund_summary || null,
      };

      setPackageSummary?.(summaryData);
      setSalesSummary?.(summaryData);

      setValue("discountType", cart.discount_type || "amount");
      setValue("discountValue", cart.discount || 0);
      setValue("taxes", {
        retailSalesTax: Boolean(cart?.has_retail_tax),
        serviceSalesTax: Boolean(cart?.has_service_tax),
      });
      setValue(
        "location_id",
        cart?.location_id ? String(cart.location_id) : "",
      );

      if (cart.cart_payment) {
        const payment = cart.cart_payment;
        setValue("tip_type", payment.tip_type || "percentage");
        setValue("tip_amount", payment.tip_amount || cart?.tip_amount || "");
      } else {
        setValue("tip_amount", cart?.tip_amount || "");
      }
      setValue(
        "user_tips",
        Object.fromEntries(
          (cart?.tips || []).map((tip) => [
            String(tip.user_id),
            Number(tip.tip_amount || 0),
          ]),
        ),
      );
      setValue("cart_payment", cart.cart_payment || {});
      setValue("deposit_payments", cart.deposit_payments || []);
      setValue("refunds", cart?.refunds || []);
      setValue("is_refundable", cart?.is_refundable);
      setValue("type", cart?.type || null);
      setRecalculateInvoiceSummary(false);
    } catch (error) {
      toast.error("Failed to fetch cart details");
    } finally {
      setLoading(false);
    }
  };

  const fetchClients = async () => {
    try {
      setLoading(true);

      const { data } = await api.post("/api/clients");

      const formattedClients =
        Array.isArray(data?.data) && data.data.length > 0
          ? data.data
              .filter(
                (client) =>
                  client?.status !== "deleted" && client?.is_deleted !== true,
              )
              .map((client) => ({
                ...client,
                label: `${client?.first_name ?? ""} ${client?.last_name ?? ""}`,
                value: client?.id ?? "",
              }))
          : [];

      setClients(formattedClients);
      return formattedClients;
    } catch (error) {
      console.error("Failed to fetch clients", error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const payload = effectiveSelectedLocationId
        ? { location_id: Number(effectiveSelectedLocationId) }
        : {};
      const { data } = await api.post("/api/users", payload);

      const formattedUsers =
        Array.isArray(data?.data) && data.data.length > 0
          ? data.data.map((user) => ({
              ...user,
              label: getFullName(user?.first_name, user?.last_name),
              value: user?.id ?? "",
            }))
          : [];

      setUsers(formattedUsers);
    } catch (error) {
      console.error("Failed to fetch clients", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditItem = (item) => {
    setValue("price", item?.price ?? 0);
    setValue("quantity", item?.quantity ?? 0);
    setValue("selected_item", item);
    setIsEditPackageModalOpen(true);
  };

  function handleClose() {
    setIsCalendarSidebarOpen?.((prev) => ({
      ...prev,
      isOpen: false,
      id: null,
      salesHistoryId: null,
    }));

    setIsQuickSaleSidebarOpen?.({
      isOpen: false,
      screen: "quick-sales",
      id: null,
    });

    if (waitListAction?.setScreen) {
      waitListAction?.setScreen("main");
    }

    if (setLinkedAppointmentScreen) {
      resetLinkedAppointmentState();
      setLinkedAppointmentScreen("main");
    }

    setScreen("payment");
    setQuickSaleEditId(null);
    setSalesHistoryId?.(null);
    setPackageId?.(null);
    reset();
    setSelectedPayment(null);

    setIsAddCard(false);
    setIsCardOnFile(false);
    setIsPaymentMethodPopoverOpen(false);
    setShowPaymentMethods(false);
    setStripeData(null);
    setSelectedCard(null);
    setPaymentMethodOptions([]);
    setPackageSummary(INITIAL_PACKAGE_SUMMARY);
  }

  const openChangePaymentMethod = () => {
    setSelectedPayment(null);
    setIsPaymentMethodPopoverOpen(true);
    setShowPaymentMethods(true);
  };

  function resetLinkedAppointmentState() {
    if (linkedAppointmentScreen !== "checkout") return;

    appointmentAction?.resetAppointmentSidebarState?.();
  }

  const clientSelect = (val) => {
    const currentSelectedClient = form.getValues("selected_client") || {};
    const selectedClient =
      typeof val === "object"
        ? val || {}
        : clients.find((c) => c.id === Number(val)) ||
          (Number(currentSelectedClient?.id) === Number(val)
            ? currentSelectedClient
            : {});
    setValue("client_id", selectedClient?.id);
    setValue("selected_client", selectedClient, {
      shouldValidate: true,
    });
  };

  function handleRefund() {
    const refundDueAmount = Number(packageSummary?.refund_due_amount || 0);
    const defaultRefundAmount =
      refundDueAmount > 0
        ? refundDueAmount
        : Number(packageSummary?.refundable_amount || 0);

    setIsRefundModalOpen(true);
    setRefundData({
      refund_amount: defaultRefundAmount,
      refund_mode: "original_payment_methods",
      refund_summary: packageSummary?.refund_summary || null,
      confirm_only: false,
    });
  }

  const getRefundDueReason = () => {
    const discountAmount = Number(packageSummary?.discount || 0);

    if (discountAmount > 0) {
      return "Refund due to discount applied at checkout";
    }

    return "Refund due to checkout adjustment";
  };

  const quickSaleSubmit = async (formDataValues) => {
    try {
      if (!quickSalesItems?.length) {
        toast.error("Please add at least one item");
        return;
      }

      if (!formDataValues.client_id) {
        toast.error("Please select a client");
        return;
      }

      setLoading(true);
      setIsPaymentProcessing(true);
      setIsPaymentSuccess(false);

      const rawUserTips = form.getValues("user_tips") || {};
      const formattedUserTips = Object.entries(rawUserTips).map(
        ([userId, amount]) => ({
          user_id: Number(userId),
          tip_type: tip_type,
          tip_value: Number(tip_amount), // overall tip %
          tip_amount: Number(amount || 0),
        }),
      );

      const payload = {
        ...(appointmentDetails?.id
          ? { appointment_id: appointmentDetails.id }
          : { package_id: packageId }),
        ...(effectiveSelectedLocationId
          ? { location_id: Number(effectiveSelectedLocationId) }
          : {}),

        client_id: Number(formDataValues.selected_client?.id),

        tax_amount: Number(packageSummary.tax || 0),
        subtotal: Number(packageSummary.subtotal || 0),
        total: Number(packageSummary.total || 0),

        discount_type: discountType || null,
        discount: Number(discountValue || 0),

        discount_amount: Number(packageSummary.discount || 0),
        credit_value: 0,

        items: quickSalesItems.map((item) => ({
          type: item.type, // must be services | products | packages

          itemable_id:
            item.service_option_id ||
            item.product_id ||
            item.package_id ||
            item.id,

          name: item.name,

          has_packages_or_memberships:
            item.has_packages_or_memberships ?? false,

          price: Number(
            (item.type === "products"
              ? (item.retail_cost ?? item.price)
              : item.price) || 0,
          ),
          quantity: Number(item.quantity || 1),

          item_discount_type: item.discount_type || null,
          item_discount: item.discount ? Number(item.discount) : null,

          user_id: item?.user_id ? Number(item.user_id) : null,
        })),

        payment_mode: formDataValues.payment_mode || "cash",
        amount: Number(packageSummary.remaining_balance || 0),

        tip_type: tip_type || null,
        tip_amount: Number(tip_amount || 0),

        has_service_tax: Boolean(formDataValues?.taxes?.serviceSalesTax),
        has_retail_tax: Boolean(formDataValues?.taxes?.retailSalesTax),
        user_tips: formattedUserTips,

        ...(selectedCard?.id ? { payment_method_id: selectedCard.id } : {}),
      };

      const { data, error } = await api.post("/api/add-cart", payload);

      if (error) {
        throw error;
      }

      if (data?.data) {
        setIsPaymentSuccess(true);

        setTimeout(() => {
          toast.success("Cart added successfully");

          setIsPaymentProcessing(false);
          setIsPaymentSuccess(false);
          const newId = data?.data?.id;
          setQuickSaleEditId(newId);
          setScreen("details");
          reset();

          if (
            appointmentDetails?.id &&
            Number(packageSummary?.refund_due_amount || 0) > 0
          ) {
            setRefundData({
              refund_amount: Number(packageSummary?.refund_due_amount || 0),
              refund_mode: "original_payment_methods",
              refund_summary: packageSummary?.refund_summary || null,
              confirm_only: true,
              reason: getRefundDueReason(),
            });
            setIsRefundModalOpen(true);
          }

          fetchCalendar?.();
          refreshAppointmentsList?.();
        }, 1500);
      }
    } catch (error) {
      toast.error("Unable to process payment. Please try again.");
      setIsPaymentProcessing(false);
      setIsPaymentSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    packageId,
    isLocationLocked: Boolean(selectedLocationId),
    selectedLocationId: effectiveSelectedLocationId,
    clientSelect,
    quickSaleSubmit,
    handleClose,
    fetchClients,
    fetchCartShow,
    handleEditItem,

    setIsConfirmationDelete,
    isConfirmationDelete,
    setAddServicesAndProducts,
    addServicesAndProducts,

    isClientViewOpen,
    setIsClientViewOpen,
    users,
    clients,
    setClients,

    clientEditId,
    setClientEditId,
    packageSummary,
    isTaxesOpen,
    setIsTaxesOpen,
    isTipsOpen,
    setIsTipsOpen,
    recalculateInvoiceSummary,
    setRecalculateInvoiceSummary,

    isEditPackageModalOpen,
    setIsEditPackageModalOpen,
    isDiscountOpen,
    setIsDiscountOpen,

    screen,
    setScreen,
    isPaymentProcessing,
    isPaymentSuccess,

    setQuickSaleEditId,
    quickSaleEditId,
    effectiveEditId,
    tipOptions,
    tipCalculationSettings,

    isRefundModalOpen,
    setIsRefundModalOpen,
    selectedPayment,
    setSelectedPayment,
    isPaymentMethodPopoverOpen,
    setIsPaymentMethodPopoverOpen,
    showPaymentMethods,
    setShowPaymentMethods,
    refundData,
    setRefundData,
    handleRefund,

    isAddCard,
    setIsAddCard,
    isCardOnFile,
    setIsCardOnFile,
    stripeData,
    setStripeData,
    selectedCard,
    setSelectedCard,
    paymentMethodOptions,
    setPaymentMethodOptions,
    isLoadingOptions,
    fetchPaymentMethods,
    openChangePaymentMethod,
    isCalendarSidebarOpen,
    setIsCalendarSidebarOpen,
    appointmentDetails,

    isQuickSaleSidebarOpen,
    setIsQuickSaleSidebarOpen,
    setPackageSummary,
  };
};
