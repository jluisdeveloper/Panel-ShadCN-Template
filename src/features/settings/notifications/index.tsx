import ContentSection from '../components/content-section'
import { NotificationsForm } from './notifications-form'

export default function SettingsNotifications() {
  return (
    <ContentSection
      title='Notificaciones'
      desc='Configura que notificaciones quieres recibir y de que forma.'
    >
      <NotificationsForm />
    </ContentSection>
  )
}
