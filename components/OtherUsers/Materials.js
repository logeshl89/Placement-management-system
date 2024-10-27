'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from 'next/navigation'

export function StudyMaterialForm() {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [isUpdating, setIsUpdating] = useState(false)
    const [materialId, setMaterialId] = useState(null)
    const router = useRouter()

    useEffect(() => {
        // Ensure router.query is defined before destructuring
        if (router.query && router.query.id) {
            const { id } = router.query;

            // Simulating fetching data by id for the demo
            const demoMaterial = {
                id: id,
                title: `Demo Material ${id}`,
                content: `This is the content for demo material ${id}.`
            };

            // Update state with demo material data
            setIsUpdating(true);
            setTitle(demoMaterial.title);
            setContent(demoMaterial.content);
            setMaterialId(demoMaterial.id);
        }
    }, [router.query]);

    const handleSubmit = (e) => {
        e.preventDefault()

        const materialData = { title, content }

        if (isUpdating) {
            // Log update action to the console for demo
            console.log('Updating material:', materialId, materialData)
            alert(`Material Updated: ${JSON.stringify(materialData)}`)
            // Simulate redirect after update
            router.push('/study-materials') // redirect after update
        } else {
            // Log create action to the console for demo
            console.log('Creating material:', materialData)
            alert(`Material Created: ${JSON.stringify(materialData)}`)
            // Simulate redirect after creation
            router.push('/study-materials') // redirect after creation
        }
    }

    return (
        <div className="container mx-auto p-4">
            <Card>
                <CardHeader>
                    <CardTitle>{isUpdating ? 'Update Study Material' : 'Create Study Material'}</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            placeholder="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                        <Textarea
                            placeholder="Content"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            required
                        />
                        <div className="flex justify-end">
                            <Button type="submit">{isUpdating ? 'Update' : 'Create'}</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
