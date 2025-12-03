import { useDeleteNotificationMutation, useNotificationsListQuery } from '@/api/notifications'
import ThemedButton from '@/components/ui/common/button'
import ThemedIconButton from '@/components/ui/common/icon-button'
import ThemedText from '@/components/ui/common/typography/text'
import ThemedContainer from '@/components/ui/layout/container'
import FlexContainer from '@/components/ui/layout/flex-container'
import ThemedTable, { TableData } from '@/components/ui/table'
import { Tooltip } from '@/components/ui/tooltip'
import { formatDateTime } from '@/utils/helpers/formatDateTime'
import { DocumentText1, Trash } from 'iconsax-react'
import { FC, useState } from 'react'
import ThemedDialog from '@/components/ui/dialog/index';
import PrimaryButton from '@/components/ui/common/primary-button'
import { toaster } from '@/components/ui/toaster'
import ThemedEmptyState from '@/components/ui/empty-state'
import CreateNotificationDialog from '../dialogs/notification/create'

const Notifications: FC = () => {

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState<boolean>(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState<boolean>(false);
  const [selectedNotificationId, setSelectedNotificationId] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const { data: notificationsData, refetch } = useNotificationsListQuery({});
  const [deleteNotification] = useDeleteNotificationMutation({});

  const handleCancelDialog = (): void => {
    setSelectedNotificationId(null);
    setIsConfirmDialogOpen(false);
  }

  const handleDelete = (id: string): void => {
    setSelectedNotificationId(id);
    setIsConfirmDialogOpen(true);
  }

  const submitDeletion = async (): Promise<void> => {
    setIsSubmitted(true);
    if (!selectedNotificationId) return;

    try {
      await deleteNotification({ infoBoardId: selectedNotificationId });

      setTimeout(() => {
        toaster.create({
          title: "Uspešno brisanje",
          description: `Uspešno ste obrisali obaveštenje.`,
          type: 'success',
        });
      }, 800);

    } catch (e) {

    } finally {
      setTimeout(() => {
        setIsSubmitted(false);
        setIsConfirmDialogOpen(false);
        setSelectedNotificationId(null);
        refetch();
      }, 1000);
    }
  }

  const handleCloseCreateDialog = () =>
    setIsCreateDialogOpen(false);

  const notifications: TableData = {
    header: ["Naslov", "Opis", "Autor", { value: "Datum kreiranja", minWidth: 150 }, ""],
    footer: { totalCountTitle: 'Ukupan broj obaveštenja:' },
    total: notificationsData?.totalRecordsCount || notificationsData?.length,
    data: notificationsData?.map((notification: any) => ({
      subject: notification?.subject,
      description: notification?.description,
      createdBy: notification?.createdBy,
      createdAtUtc: formatDateTime({ date: notification?.createdAtUtc }),
      action: <Tooltip
        content="Obriši obaveštenje"
        openDelay={300}
        closeDelay={100}
      >
        <ThemedIconButton colorPalette='red' onClick={() => handleDelete(notification.id)} icon='shield-security' variant='subtle'>
          <Trash size="32" />
        </ThemedIconButton>
      </Tooltip>
    })) || [],
  };

  const footer = (
    <FlexContainer direction='row' align='center' justify='space-between' minWidth='100%'>
      <ThemedButton variant={'plain'} label='Odustani'
        onClick={handleCancelDialog}
      />
      <ThemedButton colorPalette='red' icon='trash' variant={'solid'} label='Obriši' isWaiting={isSubmitted}
        onClick={submitDeletion}
      />
    </FlexContainer>
  );

  return (
    <>
      <ThemedDialog
        isDialogOpen={isConfirmDialogOpen}
        title='Brisanje obaveštenja'
        description='Da li ste sigurni da želite da obrišete obaveštenje?'
        footer={footer}
      />

      <CreateNotificationDialog
        open={isCreateDialogOpen}
        onClose={handleCloseCreateDialog}
      />

      <FlexContainer direction='row' align='center' justify='flex-end'>
        <PrimaryButton
          colorPalette='primary'
          variant='solid'
          icon='add'
          label='Kreiraj obaveštenje'
          onClick={() => setIsCreateDialogOpen(true)}
        />
      </FlexContainer>
      <ThemedContainer p={0}>
        <ThemedText mb='16px' fontWeight='bold' color='highlighted'>Prethodna obaveštenja</ThemedText>

        {notificationsData?.length > 0 ?
          (
            <ThemedTable
              data={notifications}
              page={1}
              textAlignEndOnLast
              usePagination
            />
          ) : (
            <ThemedEmptyState
              size='sm'
              icon={<DocumentText1 />}
              title='Nema podataka'
              description='Nema obaveštenja za prikaz. Dodaj novo klikom na dugme.'
              action={<ThemedButton icon='add' m='0 auto' marginTop='24px' variant='subtle' colorPalette='primary' label='Kreiraj ' />}
            />
          )
        }
      </ThemedContainer>
    </>
  )
}

export default Notifications