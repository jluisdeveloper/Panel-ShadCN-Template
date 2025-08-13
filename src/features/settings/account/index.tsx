import ContentSection from '../components/content-section'
import { AccountForm } from './account-form'

export default function SettingsAccount() {
  return (
    <ContentSection
      title="Personaliza tu cuenta"
      desc="Elige el plan que mejor se adapte a tus necesidades y disfruta de ventajas exclusivas"
    >
      <AccountForm />
    </ContentSection>
  )
}
