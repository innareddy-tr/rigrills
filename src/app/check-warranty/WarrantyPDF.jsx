// components/WarrantyPDF.jsx
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";
import { format } from "date-fns";

const styles = StyleSheet.create({
    page: {
        padding: 40,
        backgroundColor: "#FFFFFF",
        fontFamily: "Helvetica",
    },

    container: {
        border: "2px solid #ddd0fc", // emerald-200
        borderRadius: 10,
        padding: 30,
    },

    title: {
        textAlign: "center",
        fontSize: 28,
        marginBottom: 4,
        fontWeight: "bold",
        color: "#4a10c9", // emerald-900
    },

    underline: {
        height: 3,
        width: 120,
        backgroundColor: "#7c3aed", // emerald-500
        marginLeft: "auto",
        marginRight: "auto",
        marginBottom: 20,
    },

    sectionGrid: {
        marginTop: 10,
        marginBottom: 25,
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
    },

    gridItem: {
        width: "50%",
        marginBottom: 12,
    },

    label: {
        fontSize: 12,
        color: "#71717a", // zinc-500
    },

    value: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#3f3f46", // zinc-800
    },

    bodyWrapper: {
        backgroundColor: "#f5f6f7", // zinc-50
        padding: 18,
        borderRadius: 10,
    },

    serviceTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#4a10c9",
        borderLeft: "4px solid #5b17f0",
        paddingLeft: 10,
        marginBottom: 10,
    },

    subService: {
        fontSize: 16,
        fontWeight: "medium",
        color: "#3f3f46",
        paddingLeft: 10,
        marginBottom: 20,
    },

    warrantyHeading: {
        fontSize: 15,
        fontWeight: "bold",
        color: "#5b17f0",
        borderBottom: "1px solid #ddd0fc",
        paddingBottom: 6,
        marginBottom: 15,
    },

    warrantyRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingBottom: 6,
        marginBottom: 6,
        borderBottom: "1px dashed #cccccc",
    },

    warrantyLabel: {
        fontSize: 13,
        fontWeight: "medium",
        color: "#3f3f46",
    },

    warrantyValue: {
        fontSize: 13,
        fontWeight: "bold",
        color: "#18181b",
    },

    footer: {
        marginTop: 30,
        paddingTop: 12,
        borderTop: "1px solid #e4e4e7",
        flexDirection: "row",
        justifyContent: "space-between",
        fontSize: 11,
        color: "#71717a",
    },

    signatureSpace: {
        height: 30,
    },
});

export default function WarrantyPDF({ item, order }) {
    return (
        <Document>
            <Page size="A4" orientation="landscape" style={styles.page}>
                <View style={styles.container}>

                    {/* Title */}
                    <Text style={styles.title}>WARRANTY CERTIFICATE</Text>
                    <View style={styles.underline}></View>

                    {/* Customer Details */}
                    <View style={styles.sectionGrid}>
                        <View style={styles.gridItem}>
                            <Text style={styles.label}>Customer Name</Text>
                            <Text style={styles.value}>{order.customer.name}</Text>
                        </View>

                        <View style={styles.gridItem}>
                            <Text style={styles.label}>Order Number</Text>
                            <Text style={styles.value}>{order.orderNo}</Text>
                        </View>

                        <View style={styles.gridItem}>
                            <Text style={styles.label}>Service</Text>
                            <Text style={styles.value}>{item.service.title}</Text>
                        </View>

                        <View style={styles.gridItem}>
                            <Text style={styles.label}>Installation Date</Text>
                            <Text style={styles.value}>
                                {order.installDate
                                    ? format(new Date(order.installDate), "PPP")
                                    : "N/A"}
                            </Text>
                        </View>
                    </View>

                    {/* Certificate Body */}
                    <View style={styles.bodyWrapper}>
                        <Text style={styles.serviceTitle}>{item.service.title}</Text>

                        {item.subService && (
                            <Text style={styles.subService}>{item.subService.title}</Text>
                        )}

                        {/* Warranty Heading */}
                        <Text style={styles.warrantyHeading}>Warranty Coverage</Text>

                        {/* Warranty Rows */}
                        {Object.entries(item.warranty).map(([key, w]) => (
                            <View key={key} style={styles.warrantyRow}>
                                <Text style={styles.warrantyLabel}>{w.label}</Text>
                                <Text style={styles.warrantyValue}>
                                    {w.durationMonths} Months{" "}
                                    {w.expiresOn &&
                                        `(Expires: ${format(new Date(w.expiresOn), "PP")})`}
                                </Text>
                            </View>
                        ))}
                    </View>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <View>
                            <Text>Reddy Invisible Grills</Text>
                            <Text>Support: +91 9676282296</Text>
                        </View>

                        <View>
                            <Text>Authorized Signature</Text>
                            <View style={styles.signatureSpace} />
                        </View>
                    </View>

                </View>
            </Page>
        </Document>
    );
}
