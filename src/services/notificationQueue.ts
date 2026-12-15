// Shared notification operation queue

let notificationQueue: Promise<void> =
  Promise.resolve();

// Execute notification operations sequentially

export function queueNotificationOperation<T>(
  operation: () => Promise<T>
): Promise<T> {

  const nextOperation =
    notificationQueue.then(operation);

  notificationQueue = nextOperation.then(
    () => {},
    () => {}
  );

  return nextOperation;
}