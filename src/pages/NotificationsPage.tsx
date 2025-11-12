import { BackButton } from "@/components/ui/back-button"

export default function NotificationsPage() {
  return (
    <div className="relative min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4">
      <BackButton to="/" />

      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Notifications
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Coming Soon
        </p>
      </div>
    </div>
  )
}
