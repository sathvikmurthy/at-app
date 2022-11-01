import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TextInput, StatusBar, ScrollView } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { Button, Checkbox } from "react-native-paper";
import { supabase } from "./supabase/supabase";
import 'react-native-url-polyfill/auto';


export default function App() {

    const [hasPermission, setHasPermission] = useState(null);
    const [scanned, setScanned] = useState(false);

    const [scanId, setScanId] = useState(0);
    const [isOpen, setIsOpen] = useState(false);

    const [statusName, setStatusName] = useState("")
    const [statusSrn, setStatusSrn] = useState("");

    const [statusChecks, setStatusChecks] = useState({
        check_in: false,
        snack_1: false,
        dinner: false,
        snack_2: false,
        breakfast: false,
        lunch: false,
        snack_3: false
    })

    useEffect(() => {
        const getBarCodeScannerPermissions = async () => {
            const { status } = await BarCodeScanner.requestPermissionsAsync();
            setHasPermission(status === 'granted');
        }

        getBarCodeScannerPermissions();
    }, [])

    const barCodeScanned = ({ type, data }) => {
        if(scanId === parseInt(data)) {
    
        } else {
            setScanId(data)
        }
    }

    const getMember = async () => {
        let { data: MemberStatus, error } =  await supabase
            .from('MemberStatus')
            .select(`
                *,
                Member (
                    name,
                    srn
                )
            `)
            .eq('member_id', scanId)
            .single()

            return MemberStatus
    }

    const handleStatusSubmit = async () => {
        let { data: MemberStatus, error } = await supabase
            .from('MemberStatus')
            .update({
                is_present: statusChecks.check_in,
                snack_1: statusChecks.snack_1,
                dinner_1: statusChecks.dinner,
                snack_2: statusChecks.snack_2,
                breakfast_1: statusChecks.breakfast,
                lunch_1: statusChecks.lunch,
                snack_3: statusChecks.snack_3
            })
            .eq('member_id', scanId)

        setIsOpen(false);
        setScanId(0)   
    }

    const goPressed = () => {
        if(scanId != "") {
            getMember()
            .then((member) => {
                setStatusName(member.Member.name)
                setStatusSrn(member.Member.srn)
                setStatusChecks({
                    check_in: member.is_present,
                    snack_1: member.snack_1,
                    dinner: member.dinner_1,
                    snack_2: member.snack_2,
                    breakfast: member.breakfast_1,
                    lunch: member.lunch_1,
                    snack_3: member.snack_3
                })
            })
            .finally(() => {
                setIsOpen(true);
            })
        } else {
            
        }
    }
    
    

    return (
        <SafeAreaView style={styles.app}>
            {isOpen ? 
            (<SafeAreaView style={styles.app__statusupdates}>
                <View style={styles.app__statustop}>
                    <View style={styles.app__statusinfo}>
                        <Text style={styles.app__statusname}><Text style={styles.app__statuscolor}>Name:</Text> {statusName}</Text>
                        <Text style={styles.app__statussrn}><Text style={styles.app__statuscolor}>SRN:</Text> {statusSrn}</Text>
                    </View>
                    <Button mode="contained" style={styles.app__statussubmit} onPress={handleStatusSubmit}>Done</Button>
                </View>
                <View style={styles.app__statusmain}>
                    <StatusComponent title="Check In" checked={statusChecks.check_in ? 'checked' : 'unchecked'} pressed={() => {
                        setStatusChecks({
                            check_in: !statusChecks.check_in,
                            snack_1: statusChecks.snack_1,
                            dinner: statusChecks.dinner,
                            snack_2: statusChecks.snack_2,
                            breakfast: statusChecks.breakfast,
                            lunch: statusChecks.lunch,
                            snack_3: statusChecks.snack_3
                        })
                    }} />
                    <StatusComponent title="Snack 1" checked={statusChecks.snack_1 ? 'checked' : 'unchecked'} pressed={() => {
                        setStatusChecks({
                            check_in: statusChecks.check_in,
                            snack_1: !statusChecks.snack_1,
                            dinner: statusChecks.dinner,
                            snack_2: statusChecks.snack_2,
                            breakfast: statusChecks.breakfast,
                            lunch: statusChecks.lunch,
                            snack_3: statusChecks.snack_3
                        })
                    }} />
                    <StatusComponent title="Dinner" checked={statusChecks.dinner ? 'checked' : 'unchecked'} pressed={() => {
                        setStatusChecks({
                            check_in: statusChecks.check_in,
                            snack_1: statusChecks.snack_1,
                            dinner: !statusChecks.dinner,
                            snack_2: statusChecks.snack_2,
                            breakfast: statusChecks.breakfast,
                            lunch: statusChecks.lunch,
                            snack_3: statusChecks.snack_3
                        })
                    }} />
                    <StatusComponent title="Snack 2" checked={statusChecks.snack_2 ? 'checked' : 'unchecked'} pressed={() => {
                        setStatusChecks({
                            check_in: statusChecks.check_in,
                            snack_1: statusChecks.snack_1,
                            dinner: statusChecks.dinner,
                            snack_2: !statusChecks.snack_2,
                            breakfast: statusChecks.breakfast,
                            lunch: statusChecks.lunch,
                            snack_3: statusChecks.snack_3
                        })
                    }} />
                    <StatusComponent title="Breakfast" checked={statusChecks.breakfast ? 'checked' : 'unchecked'} pressed={() => {
                        setStatusChecks({
                            check_in: statusChecks.check_in,
                            snack_1: statusChecks.snack_1,
                            dinner: statusChecks.dinner,
                            snack_2: statusChecks.snack_2,
                            breakfast: !statusChecks.breakfast,
                            lunch: statusChecks.lunch,
                            snack_3: statusChecks.snack_3
                        })
                    }} />
                    <StatusComponent title="Lunch" checked={statusChecks.lunch ? 'checked' : 'unchecked'} pressed={() => {
                        setStatusChecks({
                            check_in: statusChecks.check_in,
                            snack_1: statusChecks.snack_1,
                            dinner: statusChecks.dinner,
                            snack_2: statusChecks.snack_2,
                            breakfast: statusChecks.breakfast,
                            lunch: !statusChecks.lunch,
                            snack_3: statusChecks.snack_3
                        })
                    }} />
                    <StatusComponent title="Snack 3" checked={statusChecks.snack_3 ? 'checked' : 'unchecked'} pressed={() => {
                        setStatusChecks({
                            check_in: statusChecks.check_in,
                            snack_1: statusChecks.snack_1,
                            dinner: statusChecks.dinner,
                            snack_2: statusChecks.snack_2,
                            breakfast: statusChecks.breakfast,
                            lunch: statusChecks.lunch,
                            snack_3: !statusChecks.snack_3
                        })
                    }} />
                </View>
            </SafeAreaView>) :

            (<View style={styles.app__main}>
                <Text style={styles.app__maintitle}>Scan QR</Text>
                <View style={styles.app__barcodecontain}>
                    <BarCodeScanner 
                        onBarCodeScanned={barCodeScanned}
                        style={{ height: 1000, width: 1000 }}
                    />
                </View>
                <View style={styles.app__textinp}>
                    <TextInput 
                        placeholder='Member ID'
                        value={scanId} 
                        onChangeText={setScanId}
                        style={styles.app__input} 
                        keyboardType="numeric"
                    />
                    <Button mode="contained" onPress={goPressed} style={styles.app__buttongo}>
                        Go
                    </Button>
                </View>
            </View>)
            }
            
        </SafeAreaView>
    );

    function StatusComponent(props) {
        return(
            <View style={styles.stcomp}>
                <Text style={styles.stcomp__title}>{props.title}</Text>
                <Checkbox color="#EE3F1D" uncheckedColor="#EE3F1D" status={props.checked} onPress={props.pressed} />
            </View>
        )
    }
}

const styles = StyleSheet.create({
    app: {
        flex: 1,
        backgroundColor: '#000000',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: StatusBar.currentHeight
    },

    app__main: {
        flex: 1,
        backgroundColor: '#000000',
        alignItems: 'center',
        justifyContent: 'center',
    },

    app__barcodecontain: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 300,
        width: 300,
        overflow: 'hidden',
        borderRadius: 30,
        backgroundColor: 'tomato',
        borderWidth: 2,
        borderColor: '#EE3F1D'

    },

    app__maintitle: {
        position: 'absolute',
        fontWeight: '600',
        zIndex: 1,
        top: 50,
        fontSize: 24,
        color: '#EE3F1D'
    },

    app__textinp: {
        position: 'absolute',
        bottom: 50,
        width: '80%',
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#000000'

    },

    app__input: {
        width: '70%',
        height: 50,
        borderWidth: 2,
        borderColor: '#EE3F1D',
        borderRadius: 10,
        paddingLeft: 10,
        paddingRight: 10,
        fontSize: 16,
        color: '#ffffff'
        
    },

    app__buttongo: {
        padding: 0,
        height: 50,
        fontSize: 18,
        fontWeight: 500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#EE3F1D',
        borderRadius: 10,
    },

    app__statusupdates: {
        width: '100%',
        height: '100%'
    }, 

    app__statustop: {
        width: '100%',
        backgroundColor: '#000000',
        paddingLeft: 20,
        paddingRight: 20,
        height: 80,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderColor: 'gray',
    },

    app__statusleft: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
    },

    app__statusname: {
        fontSize: 16,
        fontWeight: '500',
        paddingBottom: 5,
        color: '#ffffff',
    },

    app__statussrn: {
        fontSize: 16,
        fontWeight: '500',
        color: '#ffffff',
        textTransform: 'uppercase'
    },

    app__statuscolor: {
        color: '#EE3F1D',
        textTransform: 'uppercase'
    },

    app__statusmain: {
        backgroundColor: '#000000',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 30,
        
    },

    app__statussubmit: {
        color: '#ffffff',
        backgroundColor: '#EE3F1D',
        borderRadius: 5,

    },

    stcomp: {
        backgroundColor: '#000000',
        marginBottom: 30,
        width: '90%',
        borderRadius: 10,
        paddingLeft: 20,
        paddingRight: 20,
        height: 60,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 2,
        borderColor: '#EE3F1D'
    },

    stcomp__title: {
        color: '#ffffff',
        fontWeight: '600',
        fontSize: 14,
    }
});
