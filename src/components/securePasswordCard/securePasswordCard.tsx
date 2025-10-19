import { Text, Pressable, View } from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';
import { SecurePassword } from "../../models/securePassword";

interface SecurePasswordCardProps {
    securePasswordData: SecurePassword;
    onReveal?: () => void;
    onDelete?: () => void;
    onEdit?: () => void;
}

export const SecurePasswordCard = ({ securePasswordData, onReveal, onDelete, onEdit }: SecurePasswordCardProps) => {
    return (
        <View style={{
            backgroundColor: '#F9FAFB',
            marginLeft: 16,
            height: 60,
            borderTopStartRadius: 12,
            borderBottomStartRadius: 12,
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
            marginBottom: 12,
            paddingLeft: 16,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingRight: 16,
        }}>
            <Text style={{ fontSize: 18, color: '#0D3B66' }}>
                {securePasswordData.name}
            </Text>
            <View style={{ flexDirection: 'row', gap: 12 }}>
                <Pressable
                    onPress={onReveal}
                    style={({ pressed }) => [{
                        opacity: pressed ? 0.7 : 1,
                    }]}
                >
                    <Ionicons name="eye" size={24} color="#0D3B66" />
                </Pressable>
                 <Pressable
                    onPress={onEdit}
                    style={({ pressed }) => [{
                        opacity: pressed ? 0.7 : 1,
                    }]}
                >
                   <Ionicons name="cog" size={24} color="#0D3B66" />
                </Pressable>
                <Pressable
                    onPress={onDelete}
                    style={({ pressed }) => [{
                        opacity: pressed ? 0.7 : 1,
                    }]}
                >
                    <Ionicons name="trash" size={24} color="#0D3B66" />
                </Pressable>
            </View>
        </View>
    )
}