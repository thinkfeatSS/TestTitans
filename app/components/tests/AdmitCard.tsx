import { Document, Page, Text, View, StyleSheet, Image, PDFDownloadLink } from '@react-pdf/renderer';
import Button from '@/app/components/common/Button';

const styles = StyleSheet.create({
  page: {
    padding: 30,
    backgroundColor: '#FFFFFF',
  },
  header: {
    marginBottom: 20,
    borderBottom: '1 solid #000000',
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666666',
  },
  section: {
    margin: 10,
    padding: 10,
  },
  photoSection: {
    width: 120,
    height: 140,
    border: '1 dashed #000000',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    width: 150,
    fontWeight: 'bold',
  },
  value: {
    flex: 1,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    right: 30,
    textAlign: 'center',
    borderTop: '1 solid #000000',
    paddingTop: 10,
  },
  note: {
    fontSize: 10,
    color: '#666666',
    marginTop: 5,
  }
});

interface AdmitCardData {
  seatNo: string;
  name: string;
  email: string;
  phone: string;
  applicationId: string;
  testCategory: string;
  testDate: string;
  testTime: string;
  testCenter: string;
  testVenue: string;
}

const AdmitCardPDF = ({ data }: { data: AdmitCardData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Test Titans</Text>
        <Text style={styles.subTitle}>Physical Test Admit Card</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.photoSection}>
          <Text style={styles.note}>Paste</Text>
          <Text style={styles.note}>Passport Size</Text>
          <Text style={styles.note}>Photograph</Text>
          <Text style={styles.note}>Here</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Seat No:</Text>
          <Text style={styles.value}>{data.seatNo}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Application ID:</Text>
          <Text style={styles.value}>{data.applicationId}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Candidate Name:</Text>
          <Text style={styles.value}>{data.name}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{data.email}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Phone:</Text>
          <Text style={styles.value}>{data.phone}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Test Category:</Text>
          <Text style={styles.value}>{data.testCategory}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Test Date:</Text>
          <Text style={styles.value}>{data.testDate}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Test Time:</Text>
          <Text style={styles.value}>{data.testTime}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Test Center:</Text>
          <Text style={styles.value}>{data.testCenter}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Venue:</Text>
          <Text style={styles.value}>{data.testVenue}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 10 }}>Important Instructions:</Text>
        <Text style={styles.note}>1. Bring this admit card along with your original CNIC/B-Form</Text>
        <Text style={styles.note}>2. Arrive at least 30 minutes before the test time</Text>
        <Text style={styles.note}>3. Paste a recent passport size photograph on this card</Text>
        <Text style={styles.note}>4. Bring blue/black ballpoint pens</Text>
        <Text style={styles.note}>5. No electronic devices are allowed in the test center</Text>
      </View>

      <View style={styles.footer}>
        <Text>This is a computer-generated document. No signature is required.</Text>
        <Text style={styles.note}>For any queries, contact support@testtitans.com</Text>
      </View>
    </Page>
  </Document>
);

export const DownloadAdmitCard = ({ data }: { data: AdmitCardData }) => (
  <PDFDownloadLink
    document={<AdmitCardPDF data={data} />}
    fileName={`admit-card-${data.applicationId}.pdf`}
  >
    {({ loading }) => (
      <Button
        variant="outline"
        className="flex items-center space-x-2 w-full"
        disabled={loading}
      >
        {loading ? 'Generating PDF...' : 'Download Admit Card'}
      </Button>
    )}
  </PDFDownloadLink>
);