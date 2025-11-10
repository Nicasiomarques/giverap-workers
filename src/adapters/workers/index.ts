import { serverLogger } from "@/src/adapters/logging";

import { startProjectApprovalJob } from "./project-approval.job";
import { startProjectPaymentJob } from "./project-payment.job";

type StopJobs = () => void;

export const initBackgroundJobs = (): StopJobs => {
	const stopHandlers: StopJobs[] = [];

	serverLogger.info("[BackgroundJobs] Initializing background jobs...");

	stopHandlers.push(startProjectApprovalJob());
	stopHandlers.push(startProjectPaymentJob());

	return () => {
		serverLogger.info("[BackgroundJobs] Stopping background jobs...");
		for (const stop of stopHandlers) stop();
	};
};


