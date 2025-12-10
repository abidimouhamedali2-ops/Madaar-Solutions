import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { ticketsAPI } from '../services/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Upload, X, FileText, Loader2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const CreateTicketPage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [file, setFile] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        priority: 'medium'
    });

    const onDrop = useCallback(acceptedFiles => {
        if (acceptedFiles?.length > 0) {
            setFile(acceptedFiles[0]);
            toast.success('File attached successfully');
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        maxFiles: 1,
        accept: {
            'image/*': ['.jpeg', '.png', '.jpg'],
            'application/pdf': ['.pdf'],
            'text/plain': ['.txt']
        }
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                data.append(key, formData[key]);
            });
            if (file) {
                data.append('attachment', file);
            }

            await ticketsAPI.createTicket(data);
            toast.success('Ticket created successfully!');
            navigate('/tickets');
        } catch (error) {
            console.error('Error creating ticket:', error);
            toast.error('Failed to create ticket');
        } finally {
            setLoading(false);
        }
    };

    const removeFile = (e) => {
        e.stopPropagation();
        setFile(null);
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Create New Ticket</h1>
                <p className="text-muted-foreground">
                    Submit a new support request and we'll get back to you shortly.
                </p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <Card>
                    <form onSubmit={handleSubmit}>
                        <CardHeader>
                            <CardTitle>Ticket Details</CardTitle>
                            <CardDescription>
                                Please provide as much detail as possible to help us resolve your issue faster.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="title">Subject</Label>
                                <Input
                                    id="title"
                                    name="title"
                                    placeholder="Brief summary of the issue"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    className="text-lg font-medium"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="category">Category</Label>
                                    <select
                                        id="category"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    >
                                        <option value="">Select a category</option>
                                        <option value="technical">Technical Support</option>
                                        <option value="financial">Financial / Billing</option>
                                        <option value="product">Product Feature</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="priority">Priority</Label>
                                    <div className="flex gap-2">
                                        {['low', 'medium', 'high', 'urgent'].map((p) => (
                                            <button
                                                key={p}
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, priority: p }))}
                                                className={`
                                                    flex-1 px-3 py-2 rounded-md text-sm font-medium capitalize transition-all
                                                    ${formData.priority === p
                                                        ? 'bg-primary text-primary-foreground shadow-md scale-105'
                                                        : 'bg-secondary/10 text-secondary hover:bg-secondary/20'}
                                                `}
                                            >
                                                {p}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <textarea
                                    id="description"
                                    name="description"
                                    rows="6"
                                    placeholder="Describe the issue in detail..."
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Attachments (Optional)</Label>
                                <div
                                    {...getRootProps()}
                                    className={`
                                        border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
                                        ${isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-primary/50'}
                                    `}
                                >
                                    <input {...getInputProps()} />
                                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                        <div className="p-3 rounded-full bg-secondary/10 text-secondary">
                                            <Upload className="h-6 w-6" />
                                        </div>
                                        {isDragActive ? (
                                            <p>Drop the file here...</p>
                                        ) : (
                                            <>
                                                <p className="font-medium text-foreground">Click to upload or drag and drop</p>
                                                <p className="text-xs">SVG, PNG, JPG or PDF (max. 10MB)</p>
                                            </>
                                        )}
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {file && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="flex items-center justify-between p-3 bg-muted/50 rounded-md border"
                                        >
                                            <div className="flex items-center gap-3">
                                                <FileText className="h-5 w-5 text-primary" />
                                                <div className="text-sm">
                                                    <p className="font-medium">{file.name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {(file.size / 1024 / 1024).toFixed(2)} MB
                                                    </p>
                                                </div>
                                            </div>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                onClick={removeFile}
                                                className="text-muted-foreground hover:text-destructive"
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-4 border-t bg-muted/10 p-6">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => navigate('/tickets')}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={loading}
                                className="min-w-[150px]"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        Submit Ticket
                                        <CheckCircle2 className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </motion.div>
        </div>
    );
};

export default CreateTicketPage;
