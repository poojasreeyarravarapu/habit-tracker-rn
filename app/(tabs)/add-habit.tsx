import { DATABASE_ID, databases, HABITS_COLLECTION_ID } from "@/lib/appwrite";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { ID } from "react-native-appwrite";
import { Button, SegmentedButtons, Text, TextInput, useTheme } from "react-native-paper";

const FREQUENCIES = ["daily", "weekly", "monthly"]
type Frequency = (typeof FREQUENCIES)[number];

export default function AddHabitScreen() {
    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [frequency, setFrequency] = useState<Frequency>("daily");
    const [error, setError] = useState<string>("");

    const { user } = useAuth();
    const router = useRouter();
    const theme = useTheme();



    const handleSubmit = async () => {
        if (!user) return;
        try {
            await databases.createDocument(
                DATABASE_ID,
                HABITS_COLLECTION_ID,
                ID.unique(),
                {
                    user_id: user.$id,
                    title,
                    description,
                    frequency,
                    streak_count: 0,
                    last_completed: "",
                    created_at: new Date().toISOString(),
                }
            );

            // ✅ Reset the fields
            setTitle("");
            setDescription("");
            setFrequency("daily");
            setError("");

            // ✅ Delay going back slightly to allow UI to update
            setTimeout(() => {
                router.back();
            }, 100); // 100ms is usually enough

        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
                return;
            }
            setError("There was an error creating the habit!");
        }
    };

    return (
        <View style={styles.container}>
            <TextInput label="Title" mode="outlined" onChangeText={setTitle} style={styles.input} textColor="#000000" value={title} />
            <TextInput label="Description" mode="outlined" onChangeText={setDescription} style={styles.input} textColor="#000000" value={description} />
            <View style={styles.frequencyContainer}>
                <SegmentedButtons
                    value={frequency} onValueChange={(value) => setFrequency(value as Frequency)} buttons={FREQUENCIES.map((freq) => ({
                        value: freq,
                        label: freq.charAt(0).toUpperCase() + freq.slice(1),
                    }))} theme={{
                        colors: {
                            onSurface: "#000000", // Change to "#ffffff" if you want white text
                        },
                    }} />
                {error && <Text style={{ color: theme.colors.error }}>{error}</Text>}
            </View>
            <Button mode="contained" style={styles.button} onPress={handleSubmit} disabled={!title || !description}>Add Habit</Button>
        </View>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#c696de",
        color: "#ffffff",
    },
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#f5f5f5",
    },
    input: {
        marginBottom: 16,
        backgroundColor: "#fff",
    },
    frequencyContainer: {
        marginBottom: 24,
    },

})