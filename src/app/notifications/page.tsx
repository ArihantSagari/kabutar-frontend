import PageWrapper from "@/components/landing/page-wrapper"

export default function NotificationsPage() {
  return (
    <PageWrapper
      title="Notifications"
      description="Stay updated with important activities on your Kabutar account."
    >

      <h2 className="text-xl font-semibold text-foreground">
        Message Alerts
      </h2>

      <p>
        Receive instant notifications when someone sends you a message
        or interacts with your profile.
      </p>

      <h2 className="text-xl font-semibold text-foreground">
        Friend Requests
      </h2>

      <p>
        Kabutar notifies you when someone sends a friend request
        or accepts your request.
      </p>

      <h2 className="text-xl font-semibold text-foreground">
        System Updates
      </h2>

      <p>
        Important announcements and feature updates will be delivered
        through notifications.
      </p>

    </PageWrapper>
  )
}