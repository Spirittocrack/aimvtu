// free signals: https://194-242-56-10.sslip.io/m/gh
import { AssistantChatProvider } from '../../contexts/AssistantChatContext';
import AssistantChat from './AssistantChat';

function AssistantDrawerContent({ onClose }) {
  return (
    <AssistantChatProvider>
      <AssistantChat mode="drawer" onClose={onClose} />
    </AssistantChatProvider>
  );
}

export default AssistantDrawerContent;
