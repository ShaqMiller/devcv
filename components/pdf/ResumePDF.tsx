import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Link,
} from '@react-pdf/renderer'
import type { ResumeData } from '@/types'

const s = StyleSheet.create({
  page: {
    fontFamily: 'Times-Roman',
    fontSize: 11,
    color: '#111111',
    paddingTop: 40,
    paddingBottom: 40,
    paddingHorizontal: 48,
    lineHeight: 1.5,
  },
  name: {
    fontSize: 20,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 2,
  },
  title: {
    fontSize: 12,
    color: '#4b5563',
    fontFamily: 'Helvetica',
    marginBottom: 6,
  },
  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    fontSize: 9,
    color: '#6b7280',
    fontFamily: 'Helvetica',
    marginBottom: 14,
  },
  contactItem: {
    color: '#6b7280',
  },
  link: {
    color: '#3b82f6',
    textDecoration: 'none',
  },
  divider: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#e5e7eb',
    marginBottom: 12,
  },
  bio: {
    fontSize: 10,
    color: '#374151',
    marginBottom: 14,
    lineHeight: 1.6,
  },
  section: {
    marginBottom: 14,
  },
  sectionHeading: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: '#6b7280',
    borderBottomWidth: 0.5,
    borderBottomColor: '#f3f4f6',
    paddingBottom: 3,
    marginBottom: 8,
  },
  skills: {
    fontSize: 10,
    color: '#374151',
  },
  expEntry: {
    marginBottom: 10,
  },
  expHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 3,
  },
  expRole: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
  },
  expDates: {
    fontSize: 9,
    color: '#6b7280',
    fontFamily: 'Helvetica',
  },
  bullet: {
    fontSize: 10,
    color: '#374151',
    marginLeft: 12,
    marginBottom: 2,
  },
  projectEntry: {
    marginBottom: 8,
  },
  projectName: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
  },
  projectMeta: {
    fontSize: 9,
    color: '#6b7280',
    fontFamily: 'Helvetica',
    marginBottom: 2,
  },
  projectDesc: {
    fontSize: 10,
    color: '#374151',
  },
})

interface Props {
  data: ResumeData
}

export function ResumePDF({ data }: Props) {
  return (
    <Document>
      <Page size="A4" style={s.page}>

        {/* Header */}
        <Text style={s.name}>{data.name || 'Your Name'}</Text>
        <Text style={s.title}>{data.title || 'Software Engineer'}</Text>
        <View style={s.contactRow}>
          {data.email && <Text style={s.contactItem}>{data.email}</Text>}
          {data.location && <Text style={s.contactItem}>{data.location}</Text>}
          {data.github && <Link src={data.github} style={s.link}>GitHub</Link>}
          {data.website && <Link src={data.website} style={s.link}>Website</Link>}
        </View>

        <View style={s.divider} />

        {/* Bio */}
        {data.bio && <Text style={s.bio}>{data.bio}</Text>}

        {/* Skills */}
        {data.skills.length > 0 && (
          <View style={s.section}>
            <Text style={s.sectionHeading}>Skills</Text>
            <Text style={s.skills}>{data.skills.join(' · ')}</Text>
          </View>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <View style={s.section}>
            <Text style={s.sectionHeading}>Experience</Text>
            {data.experience.map((exp) => (
              <View key={exp.id} style={s.expEntry}>
                <View style={s.expHeader}>
                  <Text style={s.expRole}>
                    {exp.role}{exp.company ? `, ${exp.company}` : ''}
                  </Text>
                  <Text style={s.expDates}>
                    {exp.startDate}{exp.startDate ? ' – ' : ''}{exp.endDate ?? (exp.startDate ? 'Present' : '')}
                  </Text>
                </View>
                {exp.bullets.filter(Boolean).map((b, i) => (
                  <Text key={i} style={s.bullet}>• {b}</Text>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Projects */}
        {data.projects.length > 0 && (
          <View style={s.section}>
            <Text style={s.sectionHeading}>Projects</Text>
            {data.projects.map((p) => (
              <View key={p.id} style={s.projectEntry}>
                <Text style={s.projectName}>
                  {p.name}{p.language ? ` — ${p.language}` : ''}
                </Text>
                {p.url && <Link src={p.url} style={s.projectMeta}>{p.url}</Link>}
                {p.description && <Text style={s.projectDesc}>{p.description}</Text>}
              </View>
            ))}
          </View>
        )}

      </Page>
    </Document>
  )
}
