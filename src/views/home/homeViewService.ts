import React from "react";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { getSecureItem, setSecureItem } from "../../services/storage/encryptedStorage";
import { SecurePassword } from "../../models/securePassword";
import { Notifier } from "react-native-notifier";


export const useHomeViewService = () => {

    const navigation = useNavigation();

    const [showCreateModal, setShowCreateModal] = React.useState(false);
    const [nickname, setNickname] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [confirmPassword, setConfirmPassword] = React.useState('');
    const [editedNickname, setEditedNickname] = React.useState('');
    const [editedPassword, setEditedPassword] = React.useState('');
    const [editedConfirmPassword, setEditedConfirmPassword] = React.useState('');
    const [totalSecurePasswords, setTotalSecurePasswords] = React.useState(0);
    const [userSecurePasswords, setUserSecurePasswords] = React.useState<SecurePassword[]>([]);
    const [showRevealModal, setShowRevealModal] = React.useState(false);
    const [showDeleteModal, setShowDeleteModal] = React.useState(false);
    const [showEditModal, setShowEditModal] = React.useState(false);
    const [revealPasswordAuth, setRevealPasswordAuth] = React.useState<string>('');
    const [deletePasswordAuth, setDeletePasswordAuth] = React.useState<string>('');
    const [editPasswordAuth, setEditPasswordAuth] = React.useState<string>('');
    const [showSecurePassword, setShowSecurePassword] = React.useState<boolean>(false);
    const [editAutenticated, setEditAuthenticated] = React.useState<boolean>(false);
    const [selectedSecurePasswordData, setSelectedSecurePasswordData] = React.useState<SecurePassword | null>(null);

    React.useEffect(() => {
        getTotalSecurePasswords();
        getUserSecurePasswords();
    }, []);

    const sendToRegister = () => {
        navigation.dispatch(CommonActions.reset({
            index: 0,
            routes: [{ name: 'Auth', params: { screen: 'Register' } }],
        }));
    };

    const getTotalSecurePasswords = async () => {
        try {
            const securePasswords: SecurePassword[] = await getSecureItem('SecurePassword') || [];

            const selectedUserId = await getSecureItem('selectedUserId');

            const users = securePasswords.filter(sp => sp.userId === selectedUserId);

            setTotalSecurePasswords(users.length);
        } catch (error) {
            Notifier.showNotification({
                title: "Erro",
                description: "Falha ao obter o total de senhas seguras.",
                duration: 4000,
                showAnimationDuration: 800,
            });
            console.error('getTotalSecurePasswords error:', error);
        }
    };

    const getUserSecurePasswords = async () => {
        try {
            const securePasswords: SecurePassword[] = await getSecureItem('SecurePassword') || [];

            const selectedUserId = await getSecureItem('selectedUserId');

            const userSecurePasswords = securePasswords.filter(sp => sp.userId === selectedUserId);

            setUserSecurePasswords(userSecurePasswords);
        } catch (error) {
            Notifier.showNotification({
                title: "Erro",
                description: "Falha ao obter as senhas do usuário.",
                duration: 4000,
                showAnimationDuration: 800,
            });
            console.error('getUserSecurePasswords error:', error);
        }
    }

    const createSecurePassword = async () => {
        if (!nickname || !password || !confirmPassword) {
            Notifier.showNotification({
                title: "Atenção!",
                description: "Preencha todos os campos.",
                duration: 4000,
                showAnimationDuration: 800,
            });
            return;
        }

        if (password !== confirmPassword) {
            Notifier.showNotification({
                title: "Atenção!",
                description: "As senhas não coincidem.",
                duration: 4000,
                showAnimationDuration: 800,
            });
            return;
        }

        try {
            const selectedUserId = await getSecureItem('selectedUserId');

            const newSecurePassword: SecurePassword = {
                id: (Math.random() * 100000).toString(),
                userId: selectedUserId,
                name: nickname,
                password: password
            };

            const securePasswords: SecurePassword[] = await getSecureItem('SecurePassword') || [];

            if (securePasswords.find(sp => sp.userId === selectedUserId && sp.name === nickname)) {
                Notifier.showNotification({
                    title: "Atenção!",
                    description: "Você já possui uma senha segura com esse nome.",
                    duration: 4000,
                    showAnimationDuration: 800,
                });
                return;
            }

            securePasswords.push(newSecurePassword);

            await setSecureItem('SecurePassword', securePasswords);

            Notifier.showNotification({
                title: "Sucesso!",
                description: "Senha segura criada com sucesso.",
                duration: 4000,
                showAnimationDuration: 800,
            });

            setShowCreateModal(false);
            setNickname('');
            setPassword('');
            setConfirmPassword('');

            getTotalSecurePasswords();
            getUserSecurePasswords();
        } catch (error) {
            Notifier.showNotification({
                title: "Erro",
                description: "Não foi possível criar a senha segura.",
                duration: 4000,
                showAnimationDuration: 800,
            });
            console.error('createSecurePassword error:', error);
        }
    };

    const cancelCreateSecurePassword = () => {
        setShowCreateModal(false);
        setNickname('');
        setPassword('');
        setConfirmPassword('');
    }

    const logout = async () => {
        try {
            await setSecureItem('selectedUserId', null);

            navigation.dispatch(CommonActions.reset({
                index: 0,
                routes: [{ name: 'Auth', params: { screen: 'Login' } }],
            }));
        } catch (error) {
            Notifier.showNotification({
                title: "Erro",
                description: "Falha ao efetuar logout.",
                duration: 4000,
                showAnimationDuration: 800,
            });
            console.error('logout error:', error);
        }
    }

    const revealSecurePassword = async () => {
        try {
            const users = await getSecureItem('users') || [];

            const selectedUserId = await getSecureItem('selectedUserId');

            const currentUser = users.find((user: any) => user.id === selectedUserId);

            if (currentUser?.password !== revealPasswordAuth) {
                Notifier.showNotification({
                    title: "Atenção!",
                    description: "Senha de acesso incorreta.",
                    duration: 4000,
                    showAnimationDuration: 800,
                });
                return;
            }

            setShowSecurePassword(true);
        } catch (error) {
            Notifier.showNotification({
                title: "Erro",
                description: "Não foi possível verificar a senha de acesso.",
                duration: 4000,
                showAnimationDuration: 800,
            });
            console.error('RevealSecurePassword error:', error);
        }
    }

    const revealHandler = (securePassword: SecurePassword) => {
        setSelectedSecurePasswordData(securePassword);
        setShowRevealModal(true);
        setShowSecurePassword(false);
        setRevealPasswordAuth('');
    }

    const closeRevealHandler = () => {
        setShowRevealModal(false);
        setShowSecurePassword(false);
        setRevealPasswordAuth('');
        setSelectedSecurePasswordData(null);
    }

    const deleteHandler = (securePassword: SecurePassword) => {
        setSelectedSecurePasswordData(securePassword);
        setShowDeleteModal(true);
    }

    const closeDeleteHandler = () => {
        setShowDeleteModal(false);
        setSelectedSecurePasswordData(null);
    }

    const deleteSecurePassword = async () => {
        try {

            const users = await getSecureItem('users') || [];

            const selectedUserId = await getSecureItem('selectedUserId');

            const currentUser = users.find((user: any) => user.id === selectedUserId);

            if (currentUser?.password !== deletePasswordAuth) {
                Notifier.showNotification({
                    title: "Atenção!",
                    description: "Senha de acesso incorreta.",
                    duration: 4000,
                    showAnimationDuration: 800,
                });
                return;
            }

            const updatedSecurePasswords = userSecurePasswords.filter(sp => sp.id !== selectedSecurePasswordData?.id);
            await setSecureItem('SecurePassword', updatedSecurePasswords);

            setShowDeleteModal(false);
            setDeletePasswordAuth('');
            setSelectedSecurePasswordData(null);

            Notifier.showNotification({
                title: "Sucesso!",
                description: "Senha segura deletada com sucesso.",
                duration: 4000,
                showAnimationDuration: 800,
            });
            getTotalSecurePasswords();
            getUserSecurePasswords();
        } catch (error) {
            Notifier.showNotification({
                title: "Erro",
                description: "Não foi possível deletar a senha segura.",
                duration: 4000,
                showAnimationDuration: 800,
            });
            console.error('deleteSecurePassword error:', error);
        }
    };

    const editHandler = (securePassword: SecurePassword) => {
        setSelectedSecurePasswordData(securePassword);
        setShowEditModal(true);
        setEditPasswordAuth('');
    }

    const closeEditHandler = () => {
        setShowEditModal(false);
        setSelectedSecurePasswordData(null);
        setEditPasswordAuth('');
        setEditAuthenticated(false);
        setEditedNickname('');
        setEditedPassword('');
        setEditedConfirmPassword('');
    }

    const editSecurePassword = async () => {
        try {
            if (!editAutenticated) {
                const users = await getSecureItem('users') || [];

                const selectedUserId = await getSecureItem('selectedUserId');

                const currentUser = users.find((user: any) => user.id === selectedUserId);

                if (currentUser?.password !== editPasswordAuth) {
                    Notifier.showNotification({
                        title: "Atenção!",
                        description: "Senha de acesso incorreta.",
                        duration: 4000,
                        showAnimationDuration: 800,
                    });
                    return;
                }

                setEditAuthenticated(true);
                return;
            }

            if (editedPassword !== editedConfirmPassword) {
                Notifier.showNotification({
                    title: "Atenção!",
                    description: "As senhas não coincidem.",
                    duration: 4000,
                    showAnimationDuration: 800,
                });
                return;
            }

            const index = userSecurePasswords.findIndex(sp => sp.id === selectedSecurePasswordData?.id);

            if (index !== -1) {
                userSecurePasswords[index].name = editedNickname || userSecurePasswords[index].name;
                userSecurePasswords[index].password = editedPassword || userSecurePasswords[index].password;

                await setSecureItem('SecurePassword', userSecurePasswords);

                Notifier.showNotification({
                    title: "Sucesso!",
                    description: "Senha segura editada com sucesso.",
                    duration: 4000,
                    showAnimationDuration: 800,
                });
                setShowEditModal(false);
                setEditedNickname('');
                setEditedPassword('');
                setEditedConfirmPassword('');
                setEditPasswordAuth('');
                setSelectedSecurePasswordData(null);
                getUserSecurePasswords();
            } else {
                Notifier.showNotification({
                    title: "Erro",
                    description: "Senha segura não encontrada.",
                    duration: 4000,
                    showAnimationDuration: 800,
                });
            }
        } catch (error) {
            Notifier.showNotification({
                title: "Erro",
                description: "Não foi possível verificar a senha de acesso.",
                duration: 4000,
                showAnimationDuration: 800,
            });
            console.error('editSecurePassword error:', error);
        }
    }

    return {
        sendToRegister,
        showCreateModal,
        setShowCreateModal,
        totalSecurePasswords,
        nickname,
        setNickname,
        password,
        setPassword,
        confirmPassword,
        setConfirmPassword,
        cancelCreateSecurePassword,
        createSecurePassword,
        userSecurePasswords,
        logout,
        showRevealModal,
        setShowRevealModal,
        revealPasswordAuth,
        setRevealPasswordAuth,
        revealSecurePassword,
        showSecurePassword,
        revealHandler,
        selectedSecurePasswordData,
        closeRevealHandler,
        deleteSecurePassword,
        showDeleteModal,
        setShowDeleteModal,
        deleteHandler,
        closeDeleteHandler,
        deletePasswordAuth,
        setDeletePasswordAuth,
        showEditModal,
        setShowEditModal,
        editPasswordAuth,
        setEditPasswordAuth,
        editHandler,
        closeEditHandler,
        editSecurePassword,
        editedNickname,
        setEditedNickname,
        editedPassword,
        setEditedPassword,
        editedConfirmPassword,
        setEditedConfirmPassword,
        editAutenticated,
        setEditAuthenticated
    };
};